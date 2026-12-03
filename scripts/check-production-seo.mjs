import fs from "node:fs/promises";

const origin = "https://doghavengroup.com";
const base = new URL(process.env.SEO_BASE_URL || "http://localhost:3000");
const failures = [];
const pages = new Map();
const assets = new Set();
const sitemapImages = new Set();
const titles = new Map();
const descriptions = new Map();

function decode(value = "") {
  return value.replace(/&(?:amp|quot|apos|#x27|#39|lt|gt);/g, (entity) => ({
    "&amp;": "&", "&quot;": '"', "&apos;": "'", "&#x27;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">",
  })[entity] ?? entity);
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}=(?:"([^"]*)"|'([^']*)')`, "i"));
  return match ? decode(match[1] ?? match[2]) : undefined;
}

function sitePath(link, route = "/") {
  if (!link) return;
  const url = new URL(link, `${origin}${route}`);
  if (url.origin !== origin && url.origin !== base.origin) return;
  return url.pathname.replace(/\/$/, "") || "/";
}

function recordUnique(map, value, route, kind) {
  if (!value) failures.push(`${route}: missing ${kind}`);
  else if (map.has(value)) failures.push(`${route}: ${kind} duplicates ${map.get(value)}`);
  else map.set(value, route);
}

async function fetchPath(path, method = "GET") {
  try {
    const response = await fetch(new URL(path, base), { method, redirect: "manual", signal: AbortSignal.timeout(15000) });
    if (response.status === 200) return response;
    failures.push(`${path}: ${method} returned ${response.status}`);
  } catch (error) {
    failures.push(`${path}: ${method} failed (${error.message})`);
  }
}

async function batch(items, action) {
  const queue = Array.from(items);
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let item = queue.shift(); item !== undefined; item = queue.shift()) await action(item);
  }));
}

const sitemapResponse = await fetchPath("/sitemap.xml");
const markup = await sitemapResponse?.text() ?? "";
for (const [, urlBlock] of markup.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const location = decode(urlBlock.match(/<loc>([^<]+)<\/loc>/)?.[1]);
  if (!location.startsWith(origin + "/") && location !== origin) {
    failures.push(`Non-production sitemap URL: ${location}`);
    continue;
  }
  const path = sitePath(location);
  if (pages.has(path)) {
    failures.push(`Duplicate sitemap path: ${path}`);
    continue;
  }
  if (/^\/(?:api|docs|qa|search)(?:\/|$)/.test(path)) failures.push(`Unexpected sitemap path: ${path}`);
  pages.set(path, { links: new Set(), images: 0 });
  for (const [, rawImage] of urlBlock.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
    const image = sitePath(decode(rawImage));
    if (!image) failures.push(`${path}: unexpected external sitemap image ${rawImage}`);
    else sitemapImages.add(image);
  }
}
if (!pages.size) failures.push("Sitemap contains no public pages.");
if (!pages.has("/")) failures.push("Sitemap is missing the homepage.");
for (const image of sitemapImages) assets.add(image);

await batch(pages.keys(), async (route) => {
  const result = pages.get(route);
  const response = await fetchPath(route);
  if (!response) return;
  const html = await response.text();
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]).trim();
  const metadata = [...html.matchAll(/<(?:meta|link)\b[^>]*>/gi)].map(([tag]) => tag);
  const meta = (name) => metadata.find((tag) => attribute(tag, "name")?.toLowerCase() === name);
  const description = attribute(meta("description") ?? "", "content")?.trim();
  const canonical = attribute(metadata.find((tag) => attribute(tag, "rel") === "canonical") ?? "", "href");
  recordUnique(titles, title, route, "title");
  recordUnique(descriptions, description, route, "description");
  if (canonical !== `${origin}${route === "/" ? "" : route}`) failures.push(`${route}: wrong canonical ${canonical || "(none)"}`);
  if (/\bnoindex\b/i.test(attribute(meta("robots") ?? "", "content") ?? "")) failures.push(`${route}: unexpected noindex`);
  if ([...html.matchAll(/<h1[\s>]/gi)].length !== 1) failures.push(`${route}: expected exactly one H1`);
  if ([...html.matchAll(/<main[\s>]/gi)].length !== 1) failures.push(`${route}: expected exactly one main landmark`);

  for (const [, json] of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(json); } catch { failures.push(`${route}: invalid JSON-LD`); }
  }
  for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
    const rawHref = attribute(tag, "href");
    if (!rawHref || rawHref.startsWith("#")) continue;
    try {
      const path = sitePath(rawHref, route);
      if (path && pages.has(path)) result.links.add(path);
      else if (path) assets.add(path);
    } catch { failures.push(`${route}: malformed link ${rawHref}`); }
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    const src = attribute(tag, "src");
    if (!src) continue;
    const path = sitePath(src, route);
    if (!path) continue;
    result.images++;
    assets.add(path);
    if (attribute(tag, "alt") === undefined) failures.push(`${route}: missing alt attribute on ${path}`);
  }
});

await batch(assets, async (path) => {
  const response = await fetchPath(path, "HEAD");
  if (response && sitemapImages.has(path) && !response.headers.get("content-type")?.startsWith("image/")) {
    failures.push(`${path}: sitemap image response is not an image`);
  }
});

const robots = await (await fetchPath("/robots.txt"))?.text() ?? "";
if (!robots.includes(`${origin}/sitemap.xml`)) failures.push("Robots file is missing the public sitemap URL.");
if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) failures.push("Robots file blocks site-wide crawling.");

const depth = new Map([["/", 0]]);
for (const [route, distance] of depth) {
  for (const link of pages.get(route)?.links ?? []) {
    if (!depth.has(link)) depth.set(link, distance + 1);
  }
}
for (const route of pages.keys()) {
  if (!depth.has(route)) failures.push(`${route}: unreachable from the homepage via sitemap pages`);
}

const report = {
  checkedRoutes: pages.size,
  sitemapImages: sitemapImages.size,
  checkedAssets: assets.size,
  deepestClickDepth: Math.max(...depth.values()),
  failures,
};
await fs.mkdir(".qa-screenshots", { recursive: true });
await fs.writeFile(".qa-screenshots/production-seo-report.json", JSON.stringify(report, null, 2));
if (failures.length) {
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Production SEO check passed: ${report.checkedRoutes} routes, ${report.checkedAssets} assets, ${report.sitemapImages} sitemap images, homepage depth ${report.deepestClickDepth}.`);
}

import type { MetadataRoute } from "next";
import { academyTopics } from "@/data/academy";
import { journalArticles, pages } from "@/data/content";
import { site } from "@/data/site";
import { countriesAlphabetical } from "@/data/global-dog-ownership-index/countries";
import { worldDogStories } from "@/data/world-dog-stories";
import { globalGuides } from "@/data/global-guides";
import { breedComparisons } from "@/data/breed-comparisons";

import { dogFriendlyCities } from "@/data/dog-friendly-cities";
import { downloadResources } from "@/data/download-resources";
import { dogFlightGuides } from "@/data/dog-flight-guides";
import { internationalCountryGuides } from "@/data/international-country-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const imagesByPath = new Map<string, string[]>();
  for (const { slug, image } of downloadResources) {
    imagesByPath.set(slug.slice(1), [`${site.url}${image}`]);
  }
  for (const { slug, hero, detail } of globalGuides) {
    if (detail) imagesByPath.set(`guides/${slug}`, [hero.src, detail.src].map((src) => `${site.url}${src}`));
  }
  for (const { slug, hero, detail } of dogFriendlyCities) {
    if (detail) imagesByPath.set(`world-atlas/dog-friendly-cities/${slug}`, [hero.src, detail.src].map((src) => `${site.url}${src}`));
  }
  for (const { slug, detailAlt } of dogFlightGuides) {
    const image = `${site.url}/images/dog-flight-guides/${slug}`;
    imagesByPath.set(`global-travel/${slug}`, detailAlt ? [`${image}.webp`, `${image}-detail.webp`] : [`${image}.webp`]);
  }
  for (const guide of internationalCountryGuides) {
    const images = [guide.hero, ...guide.sections.map((section) => section.image).filter((image) => image !== undefined)];
    imagesByPath.set(`countries/${guide.slug}`, images.map(({ src }) => `${site.url}${src}`));
  }
  imagesByPath.set("uk-dog-friendly-train-breaks", [
    `${site.url}/images/doghavengroup/international/dog-life-united-kingdom-travel.webp`,
  ]);
  imagesByPath.set("global-travel/pet-transport-quote-comparison", [
    `${site.url}/images/dog-flight-guides/pet-transport-quote-comparison.webp`,
  ]);
  imagesByPath.set("global-travel/dog-travel-document-date-calculator", [
    `${site.url}/images/dog-flight-guides/dog-travel-document-date-calculator.webp`,
  ]);
  const indexBase = "world-atlas/global-dog-ownership-index";
  const staticPaths = ["", ...internationalCountryGuides.map(({ slug }) => `countries/${slug}`), ...dogFlightGuides.map(({ slug }) => `global-travel/${slug}`), ...Object.values(pages).map((page) => page.slug), "dogweddingkit", "world-atlas/dogs-of-the-world", "world-atlas/dog-friendly-cities", ...dogFriendlyCities.map(({ slug }) => `world-atlas/dog-friendly-cities/${slug}`), ...worldDogStories.map((story) => `world-atlas/dogs-of-the-world/${story.slug}`), "guides", "guides/breed-comparisons", ...breedComparisons.map((comparison) => `guides/breed-comparisons/${comparison.slug}`), ...globalGuides.map((guide) => `guides/${guide.slug}`), `${indexBase}/compare`, `${indexBase}/methodology`, `${indexBase}/sources`, ...countriesAlphabetical.map((country) => `${indexBase}/${country.slug}`), "uk-dog-friendly-train-breaks", "global-travel/dog-passport-planner", "global-travel/relocation", "global-travel/relocation-timeline", "global-travel/document-planning", "global-travel/pet-transport-quote-comparison", "global-travel/dog-travel-document-date-calculator", ...downloadResources.map(({ slug }) => slug.slice(1)), "lab/global-dog-cost-calculator", "lab/breed-fit-quiz", "lab/puppy-readiness-quiz", "lab/dog-travel-checklist", "lab/dog-age-calculator", "lab/dog-name-generator", ...academyTopics.map((topic) => `academy/${topic.slug}`), ...journalArticles.map((article) => `journal/${article.slug}`)];
  return [...new Set(staticPaths)].map((path) => ({
    url: `${site.url}${path ? `/${path}` : ""}`,
    images: imagesByPath.get(path),
  }));
}

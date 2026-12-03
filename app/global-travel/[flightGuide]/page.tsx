import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dogFlightGuides } from "@/data/dog-flight-guides";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { FlightCalculator } from "./calculator";
import "./flight-guide.css";

type Props = { params: Promise<{ flightGuide: string }> };
const base = "global-travel";
const imageDirectory = "/images/dog-flight-guides";
const imagePath = (slug: string) => `${imageDirectory}/${slug}.webp`;
const detailPath = (slug: string) => imagePath(`${slug}-detail`);
const relatedSlugs: Record<string, string[]> = {
  "airline-pet-reservation-checklist": ["flying-with-a-dog-in-cabin", "connecting-flight-with-a-dog", "flying-with-a-large-dog"],
  "ferry-vs-leshuttle-with-a-dog": ["taking-a-dog-to-france-from-uk", "taking-dog-on-ferry", "taking-a-dog-to-spain-from-uk"],
  "collecting-a-dog-from-airport-cargo": ["first-48-hours-after-moving-abroad-with-a-dog", "pet-cargo-vs-checked-baggage", "flying-with-a-large-dog"],
  "flying-with-a-large-dog": ["airline-dog-crate-size-calculator", "pet-cargo-vs-checked-baggage", "collecting-a-dog-from-airport-cargo"],
  "taking-a-dog-to-spain-from-uk": ["taking-a-dog-to-france-from-uk", "taking-dog-on-ferry", "taking-a-dog-on-trains-in-europe"],
  "bringing-a-dog-to-usa-from-canada": ["bringing-a-dog-to-canada-from-usa", "returning-home-with-dog-after-international-travel", "dog-travel-health-certificate"],
  "bringing-a-dog-to-canada-from-usa": ["bringing-a-dog-to-usa-from-canada", "returning-home-with-dog-after-international-travel", "packing-list-flying-with-dog"],
  "bringing-a-dog-to-germany-from-usa": ["bringing-a-dog-to-italy-from-usa", "taking-a-dog-on-trains-in-europe", "connecting-flight-with-a-dog"],
  "moving-to-australia-with-a-dog": ["airline-dog-crate-size-calculator", "international-dog-flight-cost-calculator", "first-48-hours-after-moving-abroad-with-a-dog"],
  "taking-a-dog-on-trains-in-europe": ["taking-dog-on-ferry", "taking-a-dog-to-france-from-uk", "bringing-a-dog-to-germany-from-usa"],
  "taking-a-dog-to-france-from-uk": ["taking-dog-on-ferry", "dog-travel-health-certificate", "returning-home-with-dog-after-international-travel"],
  "taking-a-dog-from-south-africa-to-uk": ["international-dog-flight-cost-calculator", "airline-dog-crate-size-calculator", "pet-cargo-vs-checked-baggage"],
  "bringing-a-dog-to-italy-from-usa": ["dog-travel-health-certificate", "connecting-flight-with-a-dog", "returning-home-with-dog-after-international-travel"],
  "crate-training-dog-for-flight": ["airline-dog-crate-size-calculator", "packing-list-flying-with-dog", "pet-cargo-vs-checked-baggage"],
  "connecting-flight-with-a-dog": ["flying-with-a-dog-in-cabin", "dog-flight-cancelled-rebooking-checklist", "dog-flight-temperature-restrictions"],
  "taking-dog-on-ferry": ["returning-home-with-dog-after-international-travel", "dog-travel-health-certificate", "first-48-hours-after-moving-abroad-with-a-dog"],
  "returning-home-with-dog-after-international-travel": ["dog-travel-health-certificate", "connecting-flight-with-a-dog", "taking-dog-on-ferry"],
  "dog-flight-cancelled-rebooking-checklist": ["connecting-flight-with-a-dog", "dog-flight-temperature-restrictions", "international-dog-flight-cost-calculator"],
  "dog-flight-temperature-restrictions": ["dog-flight-cancelled-rebooking-checklist", "flying-with-short-nosed-dog", "pet-cargo-vs-checked-baggage"],
  "flying-with-short-nosed-dog": ["dog-flight-temperature-restrictions", "airline-dog-crate-size-calculator", "taking-dog-on-ferry"],
  "packing-list-flying-with-dog": ["crate-training-dog-for-flight", "dog-travel-health-certificate", "first-48-hours-after-moving-abroad-with-a-dog"],
  "airline-dog-crate-size-calculator": ["crate-training-dog-for-flight", "pet-cargo-vs-checked-baggage", "international-dog-flight-cost-calculator"],
  "international-dog-flight-cost-calculator": ["pet-cargo-vs-checked-baggage", "airline-dog-crate-size-calculator", "dog-flight-cancelled-rebooking-checklist"],
  "flying-with-a-dog-in-cabin": ["connecting-flight-with-a-dog", "packing-list-flying-with-dog", "flying-with-short-nosed-dog"],
  "pet-cargo-vs-checked-baggage": ["airline-dog-crate-size-calculator", "international-dog-flight-cost-calculator", "dog-flight-temperature-restrictions"],
  "dog-travel-health-certificate": ["returning-home-with-dog-after-international-travel", "connecting-flight-with-a-dog", "packing-list-flying-with-dog"],
  "first-48-hours-after-moving-abroad-with-a-dog": ["packing-list-flying-with-dog", "international-dog-flight-cost-calculator", "dog-flight-cancelled-rebooking-checklist"],
};

function relatedTo(slug: string) {
  return dogFlightGuides.filter((guide) => relatedSlugs[slug]?.includes(guide.slug));
}

export function generateStaticParams() {
  return dogFlightGuides.map(({ slug }) => ({ flightGuide: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { flightGuide } = await params;
  const guide = dogFlightGuides.find(({ slug }) => slug === flightGuide);
  if (!guide) notFound();
  return pageMetadata(guide.title, guide.description, `${base}/${guide.slug}`, {
    url: imagePath(guide.slug), width: guide.detailAlt ? 432 : 508, height: guide.detailAlt ? 432 : 508, alt: guide.alt,
  });
}

export default async function Page({ params }: Props) {
  const { flightGuide } = await params;
  const guide = dogFlightGuides.find(({ slug }) => slug === flightGuide);
  if (!guide) notFound();
  const mode = guide.slug === "airline-dog-crate-size-calculator" ? "crate"
    : guide.slug === "international-dog-flight-cost-calculator" ? "cost" : undefined;

  return (
    <article className="section flight-guide">
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Global Travel", item: `${site.url}/${base}` },
          { "@type": "ListItem", position: 3, name: guide.title, item: `${site.url}/${base}/${guide.slug}` },
        ],
      })}
      <div className="shell">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/global-travel">Global Travel</Link></nav>
        <header className="flight-guide-header">
          <div><h1>{guide.title}</h1><p className="lead">{guide.description}</p></div>
          <figure>
            <Image src={imagePath(guide.slug)} alt={guide.alt} width={guide.detailAlt ? 432 : 508} height={guide.detailAlt ? 432 : 508}
              sizes="(max-width: 800px) 100vw, 440px" preload />
            <figcaption>Illustrative image</figcaption>
          </figure>
        </header>
        <div className="information-copy">
          {guide.sections.map(([heading, body], index) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
              {mode && index === (mode === "crate" ? 0 : 1) && <FlightCalculator mode={mode} />}
            </section>
          ))}
          {guide.checklist && (
            <section className="flight-checklist">
              <div>
                <h2>Before you travel</h2>
                <ul>{guide.checklist.map((task) => <li key={task}>{task}</li>)}</ul>
              </div>
              {guide.detailAlt && (
                <figure>
                  <Image src={detailPath(guide.slug)} alt={guide.detailAlt} width={432} height={432}
                    sizes="(max-width: 800px) 100vw, 320px" />
                  <figcaption>Illustrative image</figcaption>
                </figure>
              )}
            </section>
          )}
          <section>
            <h2>Continue planning your dog’s trip</h2>
            <ul>
              {relatedTo(guide.slug).map(({ slug, title }) => (
                <li key={slug}><Link href={`/${base}/${slug}`}>{title}</Link></li>
              ))}
              {guide.slug === "dog-travel-health-certificate" && (
                <li><Link href="/global-travel/dog-travel-document-date-calculator">Calculate a certificate planning window</Link></li>
              )}
              {(mode === "cost" || guide.slug === "pet-cargo-vs-checked-baggage") && (
                <li><Link href="/global-travel/pet-transport-quote-comparison">Compare pet transport quotes</Link></li>
              )}
              <li><Link href="/global-travel/route-guides">Find route-specific dog travel guides</Link></li>
              <li><Link href="/global-travel/dog-passport-planner">Build a route in the Dog Passport Planner</Link></li>
              <li><Link href="/lab/dog-travel-checklist">Create a dog travel checklist</Link></li>
            </ul>
          </section>
          <section>
            <h2>Official guidance</h2>
            <ul>{guide.sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}

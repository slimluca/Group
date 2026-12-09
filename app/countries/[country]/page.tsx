import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { internationalCountryGuides } from "@/data/international-country-guides";
import { pageMetadata, jsonLd } from "@/lib/metadata";

export function generateStaticParams() {
  return internationalCountryGuides.map(({ slug }) => ({ country: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const guide = internationalCountryGuides.find((item) => item.slug === country);
  if (!guide) return {};
  return pageMetadata(guide.title, guide.description, `countries/${guide.slug}`, {
    url: `https://doghavengroup.com${guide.hero.src}`,
    width: 3840,
    height: 2160,
    alt: guide.hero.alt
  });
}

export default async function CountryGuidePage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const guide = internationalCountryGuides.find((item) => item.slug === country);
  if (!guide) notFound();
  const url = `https://doghavengroup.com/countries/${guide.slug}`;
  return (
    <main>
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: url,
        image: [`https://doghavengroup.com${guide.hero.src}`],
        author: { "@type": "Organization", name: "Dog Haven Group" },
        publisher: { "@type": "Organization", name: "Dog Haven Group", url: "https://doghavengroup.com" }
      })}
      <section className="section editorial country-guide-page">
        <div className="shell">
          <p className="eyebrow"><Link href="/countries">Country guides</Link> / {guide.name}</p>
          <h1>{guide.title}</h1>
          <p className="lead">{guide.intro}</p>
          <figure className="editorial-hero-media">
            <Image src={guide.hero.src} alt={guide.hero.alt} width={3840} height={2160} priority sizes="(max-width: 900px) 100vw, 1120px" />
          </figure>
          <div className="country-guide-content">
            {guide.sections.map((section) => (
              <section className="editorial-reading country-guide-section" key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, i) => <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />)}
                {section.image && <figure className="country-guide-image"><Image src={section.image.src} alt={section.image.alt} width={3840} height={2160} sizes="(max-width: 900px) 100vw, 980px" /></figure>}
              </section>
            ))}
          </div>
          <section className="editorial-reading country-guide-official">
            <h2>Check current official information</h2>
            <p>Rules and service conditions change. Use the responsible authority for your destination and route, then confirm operator and property conditions directly.</p>
            <ul>{guide.officialLinks.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a> — {link.detail}</li>)}</ul>
          </section>
          <section className="editorial-reading country-guide-fun">
            <p className="eyebrow">A small local adventure</p>
            <h2>Make the next walk part of the plan</h2>
            <p>{guide.funPrompt}</p>
          </section>
          <nav className="country-guide-next" aria-label="More dog ownership planning">
            <Link href="/world-atlas">Compare countries in the World Atlas</Link>
            {guide.slug === "united-kingdom" && <Link href="/uk-dog-friendly-train-breaks">Plan a dog-friendly UK break by train</Link>}
            <Link href="/global-travel">Plan international dog travel</Link>
            <Link href="/academy">Explore the Dog Haven Academy</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}

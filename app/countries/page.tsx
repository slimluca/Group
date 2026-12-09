import Link from "next/link";
import { EditorialPage } from "@/components/EditorialPage";
import { countries, pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import { internationalCountryGuides } from "@/data/international-country-guides";

const page = pages.countries;
export const metadata = pageMetadata(page.title, page.description, page.slug);
export default function Page() {
  return (
    <>
      <EditorialPage page={page} />
      <section className="section editorial"><div className="shell"><h2>Country guides in Dog Haven Group</h2><p className="lead">The United States and Italy libraries now live here, alongside practical guides for other countries. Each guide is a starting point: housing, local rules and transport must be checked for the exact address and route.</p><div className="grid">{countries.map((country) => <Link className="country-card" href={country.href} key={country.href}><h3>{country.name}</h3><p>{country.summary}</p></Link>)}{internationalCountryGuides.map((country) => <Link className="country-card" href={`/countries/${country.slug}`} key={country.slug}><h3>Dog ownership in {country.name}</h3><p>{country.description}</p></Link>)}</div></div></section>
      <section className="section"><div className="shell editorial-reading"><h2>How country guidance is maintained</h2><p className="lead">A country page should explain local variation and point readers to current official authorities for information that can change.</p><p>Dog Haven Group now has practical guides for South Africa, the United States, Italy, the United Kingdom, Australia, Canada, Germany and France. Each country requires its own treatment of housing, climate, public access, transport, veterinary planning, cost and travel. Country guides do not claim that one city, council or household represents everyone.</p><p>Use the <Link href="/world-atlas">World Atlas</Link> to compare broader ownership questions, <Link href="/global-travel">Global Travel</Link> to organise a move, and the <Link href="/academy">Academy</Link> for shared dog-care foundations. Check local government, property, carrier and veterinary sources before acting on changing rules.</p><p className="muted-note">Further countries will be added when useful, sourced guidance is ready.</p></div></section>
    </>
  );
}

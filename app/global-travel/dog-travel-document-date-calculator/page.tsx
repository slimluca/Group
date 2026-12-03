import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { DocumentDateCalculator } from "./tool";
import styles from "./date-calculator.module.css";

const path = "global-travel/dog-travel-document-date-calculator";
const title = "Dog Travel Document Date Calculator";
const description = "Count back calendar days from an arrival or departure date to plan a pet health certificate or appointment window using the limits you enter.";
const image = {
  url: "/images/dog-flight-guides/dog-travel-document-date-calculator.webp",
  width: 496,
  height: 496,
  alt: "Dog owner recording a travel date at a kitchen table beside a resting dog",
};

export const metadata = pageMetadata(title, description, path, image);

export default function Page() {
  return (
    <article className="section">
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        description,
        url: `${site.url}/${path}`,
        applicationCategory: "TravelApplication",
        operatingSystem: "Any modern web browser",
      })}
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/global-travel">Global Travel</Link>
        </nav>
        <header className={styles.intro}>
          <div>
            <h1>{title}</h1>
            <p className="lead">{description}</p>
          </div>
          <Image src={image.url} alt={image.alt} width={image.width} height={image.height}
            sizes="(max-width: 760px) 100vw, 42vw" preload />
        </header>
        <div className={styles.form}><DocumentDateCalculator /></div>
        <section className="information-copy">
          <h2>Find which date the rule starts from</h2>
          <p>Check the official requirement and identify the date it uses, such as departure from your origin or arrival at the first entry point. Choose the date at that location. Enter the two calendar-day limits given by the rule, with the larger number first. The resulting dates are planning dates for the limits you entered.</p>
          <h2>Example of counting back calendar days</h2>
          <p>If the event is on 20 March and your planning limits are 10 and 2 days before it, the tool shows 10 to 18 March. That example illustrates the arithmetic. Check how your authority counts boundary dates, what happens on weekends and whether the requirement uses exact hours instead of days.</p>
          <h2>Recheck your documents if a flight moves</h2>
          <p>Ask the issuing vet or authority when a date change affects a document. The calculator uses calendar days and does not handle hour-based treatment windows, holidays or official eligibility. Keep the confirmed requirements in the <Link href="/global-travel/document-planning">dog travel document planner</Link> and see the <Link href="/global-travel/dog-travel-health-certificate">health certificate guide</Link> for questions to ask your vet.</p>
        </section>
      </div>
    </article>
  );
}

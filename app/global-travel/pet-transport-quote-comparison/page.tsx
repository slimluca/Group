import Image from "next/image";
import Link from "next/link";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { QuoteComparisonTool } from "./tool";
import "./quote.css";

const path = "global-travel/pet-transport-quote-comparison";
const title = "Pet Transport Quote Comparison";
const description = "Compare two or three pet relocation quotes side by side. Check which services are included and add up known fees in a single currency.";
const image = {
  url: "/images/dog-flight-guides/pet-transport-quote-comparison.webp",
  width: 900,
  height: 600,
  alt: "Dog owner reviewing two travel estimates at a kitchen table beside a resting setter",
};

export const metadata = pageMetadata(title, description, path, image);

export default function Page() {
  return (
    <article className="section">
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        applicationCategory: "TravelApplication",
        operatingSystem: "Any modern web browser",
        url: `${site.url}/${path}`,
        description,
      })}
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/global-travel">Global Travel</Link>
        </nav>
        <div className="quote-intro">
          <div><h1>{title}</h1><p className="lead">{description}</p></div>
          <Image src={image.url} alt={image.alt} width={image.width} height={image.height}
            sizes="(max-width: 760px) 100vw, 46vw" preload />
        </div>
        <QuoteComparisonTool />
      </div>
      <section className="section">
        <div className="shell information-copy">
          <h2>Give each provider the same details</h2>
          <p>Ask each provider to quote the same origin, arrival airport, earliest travel date and delivery address. Give them the dog’s breed and weight, along with the crate’s exterior dimensions. If one quote covers an airport handover and another covers delivery to your home, ask both providers to price the handover points you actually need.</p>
          <h2>Work out what the price covers</h2>
          <p>Use the comparison to separate the base price from extra fees you can already confirm. For an excluded item, ask for its price and whether another organisation must arrange it. For an unconfirmed item, ask who is responsible and get the answer in writing. Check whether the quoted amount covers taxes, handling during connections and waiting time at the destination.</p>
          <h2>Compare the terms as well as the cost</h2>
          <p>Find out when the price expires and what happens if weather, documents or a flight change delays the move. Ask when money is due, which charges are refundable and who will care for the dog during any delay. Compare the door-to-door timing, the number of handovers and how you will receive updates.</p>
          <p>For a single estimate, use the <Link href="/global-travel/international-dog-flight-cost-calculator">international dog flight cost calculator</Link>. For kennel estimates, use the <Link href="/global-travel/airline-dog-crate-size-calculator">airline dog crate size calculator</Link>. This comparison stays in the current page until you copy it or leave.</p>
        </div>
      </section>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { downloadResources } from "@/data/download-resources";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/metadata";

const guide = downloadResources[0];
const path = "downloads/global-dog-owner-starter-guide";
const title = "Free Dog Owner Starter Guide PDF";
const description = "Download the free 22-page Dog Haven Group guide to day-to-day life with a dog. Includes first-time owner, budget, puppy preparation and travel worksheets.";
const downloadHref = `/downloads/${guide.filename}`;
const cover = {
  url: "/images/doghavengroup/care-guides/dog-owner-starter-guide-cover.webp",
  width: 520,
  height: 736,
  alt: "Cover of the Dog Haven Group Global Dog Owner Starter Guide PDF",
};

export const metadata = pageMetadata(title, description, path, cover);

export default function Page() {
  return (
    <>
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "DigitalDocument",
        name: title,
        description,
        url: `${site.url}/${path}`,
        image: `${site.url}${cover.url}`,
        isAccessibleForFree: true,
        encoding: {
          "@type": "MediaObject",
          contentUrl: `${site.url}${downloadHref}`,
          encodingFormat: "application/pdf",
        },
      })}
      <section className="section">
        <div className="shell split">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/downloads">Downloads</Link>
            </nav>
            <h1>{title}</h1>
            <p className="lead">Get ready to live with a dog. This 22-page Dog Haven Group PDF helps you plan the daily routine, estimate costs, prepare your home and organise travel.</p>
            <div className="actions">
              <a className="button" href={downloadHref} download>Download free PDF</a>
              <Link className="button secondary" href={downloadHref}>Open the PDF</Link>
            </div>
            <p>A4 printable guide. You can open it without creating an account.</p>
          </div>
          <Image src={cover.url} width={cover.width} height={cover.height} alt={cover.alt}
            sizes="(max-width: 760px) 65vw, 340px" preload style={{ width: "min(100%, 340px)", height: "auto", justifySelf: "center" }} />
        </div>
      </section>
      <section className="section">
        <div className="shell information-copy">
          <h2>What you can plan with the guide</h2>
          <p>Start with the lifestyle pages if you are choosing a dog. They help you discuss space, daily time and household responsibilities before deciding. Use the budget worksheet to note both the costs you expect each month and larger occasional expenses you need to plan for.</p>
          <p>If you are bringing home a puppy or newly adopted adult, use the home and safety pages to decide which rooms and doors need attention, who handles the daily routine and how you will get help if your plans change. The country and travel sections help you record questions for your vet, transport provider or destination authority.</p>
          <h2>Continue online</h2>
          <ul>
            <li><Link href="/guides/questions-to-ask-before-adopting-a-dog">Questions to ask before adopting a dog</Link></li>
            <li><Link href="/guides/first-week-with-a-rescue-dog">Plan your first week with a rescue dog</Link></li>
            <li><Link href="/downloads/dog-cost-planning-workbook">Use the fillable dog cost workbook</Link></li>
            <li><Link href="/downloads/puppy-first-month-planner">Plan the first month with a puppy</Link></li>
            <li><Link href="/global-travel/dog-passport-planner">Organise travel in the Dog Passport Planner</Link></li>
            <li><Link href="/guides/dog-sitter-instructions-template">Create a care sheet for your dog sitter</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}

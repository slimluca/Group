import Link from "next/link";
import { EditorialPage } from "@/components/EditorialPage";
import { pages } from "@/data/content";
import { downloadResources } from "@/data/download-resources";
import { pageMetadata } from "@/lib/metadata";

const page = pages.downloads;
export const metadata = pageMetadata(
  "Free Dog Owner PDFs and Printable Checklists",
  "Find free Dog Haven Group PDFs for dog ownership, travel, relocation, budgeting, puppy care and dog sitter instructions.",
  page.slug,
);

export default function Page() {
  return (
    <>
      <EditorialPage page={page} />
      <section className="section editorial">
        <div className="shell information-copy">
          <h2>Free dog owner guides and fillable worksheets</h2>
          <p>Choose a starter guide or a printable worksheet for one practical job. The shorter worksheets also have fields you can fill in using a compatible PDF reader.</p>
          {downloadResources.map((resource) => (
            <section key={resource.slug}>
              <h3><Link href={resource.slug}>{resource.title}</Link></h3>
              <p>{resource.description}</p>
              <a href={`/downloads/${resource.filename}`} download>Download PDF ({resource.pageCount} pages)</a>
            </section>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="shell information-copy">
          <h2>Use the worksheet with the latest information</h2>
          <p>Write down when a price, booking or requirement was confirmed and who confirmed it. <Link href="/global-travel/route-guides">Use the route guides</Link> for official travel sources and check the current requirements again if your itinerary changes.</p>
        </div>
      </section>
    </>
  );
}

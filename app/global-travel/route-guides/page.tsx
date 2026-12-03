import Link from "next/link";
import { dogRouteGuides } from "@/data/dog-route-guides";
import { EditorialPage } from "@/components/EditorialPage";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const page = pages["route-guides"];
export const metadata = pageMetadata(page.title, page.description, page.slug);
export default function Page() {
  return (
    <>
      <EditorialPage page={page} />
      <section className="section">
        <div className="shell information-copy">
          <h2>International dog travel by route</h2>
          {dogRouteGuides.map((guide) => (
            <section key={guide.slug}>
              <h3><Link href={`/global-travel/${guide.slug}`}>{guide.title}</Link></h3>
              <p>{guide.description}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

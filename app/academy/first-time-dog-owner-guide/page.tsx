import Link from "next/link";
import { EditorialPage } from "@/components/EditorialPage";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const page = pages["first-time-dog-owner-guide"];
export const metadata = pageMetadata(page.title, page.description, page.slug);
export default function Page() {
  return (
    <>
      <EditorialPage page={page} />
      <section className="section">
        <div className="shell information-copy">
          <h2>Prepare for adoption and the first week</h2>
          <p>Use the <Link href="/guides/questions-to-ask-before-adopting-a-dog">questions to ask a dog shelter</Link> when deciding on a dog. Once you have a collection date, work through the <Link href="/guides/first-week-with-a-rescue-dog">first-week guide</Link> and <Link href="/downloads/global-dog-owner-starter-guide">download the free dog owner starter guide PDF</Link> for the household worksheets.</p>
        </div>
      </section>
    </>
  );
}

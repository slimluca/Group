import { EditorialPage } from "@/components/EditorialPage";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const page = pages["united-states"];
export const metadata = pageMetadata(page.title, page.description, page.slug, {
  url: "https://doghavengroup.com/images/doghavengroup/visuals/united-states-waterfront-golden-retriever.webp",
  width: 1536,
  height: 1024,
  alt: "A couple walking a Golden Retriever beside an urban waterfront in the United States."
});
export default function Page() { return <EditorialPage page={page} />; }

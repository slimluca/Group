import { EditorialPage } from "@/components/EditorialPage";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";

const page = pages.italy;
export const metadata = pageMetadata(page.title, page.description, page.slug, {
  url: "https://doghavengroup.com/images/doghavengroup/visuals/italy-square-whippet.webp",
  width: 1536,
  height: 1024,
  alt: "An older man walking a blue-grey Whippet through a quiet Italian stone square."
});
export default function Page() { return <EditorialPage page={page} />; }

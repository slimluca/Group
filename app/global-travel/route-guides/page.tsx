import Link from "next/link";
import { dogRouteGuides } from "@/data/dog-route-guides";
import { EditorialPage } from "@/components/EditorialPage";
import { pages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import { RoutePicker } from "./route-picker";

const page = pages["route-guides"];
export const metadata = pageMetadata(page.title, page.description, page.slug);

const departureByRoute: Record<(typeof dogRouteGuides)[number]["slug"], string> = {
  "taking-a-dog-to-spain-from-uk": "Great Britain",
  "taking-a-dog-to-france-from-uk": "Great Britain",
  "bringing-a-dog-to-usa-from-canada": "Canada",
  "bringing-a-dog-to-canada-from-usa": "United States",
  "bringing-a-dog-to-germany-from-usa": "United States",
  "bringing-a-dog-to-italy-from-usa": "United States",
  "taking-a-dog-from-south-africa-to-uk": "South Africa",
  "moving-to-australia-with-a-dog": "Various origins",
  "taking-a-dog-on-trains-in-europe": "Various origins",
};

export default function Page() {
  const routes = dogRouteGuides.map((guide) => ({
    slug: guide.slug,
    departure: departureByRoute[guide.slug] ?? "Various origins",
    content: (
      <>
        <h3><Link href={`/global-travel/${guide.slug}`}>{guide.title}</Link></h3>
        <p>{guide.description}</p>
      </>
    ),
  }));

  return (
    <EditorialPage page={page}>
      <section className="section" aria-labelledby="route-picker-title">
        <div className="shell information-copy">
          <h2 id="route-picker-title">Find your dog travel route</h2>
          <RoutePicker routes={routes} />
          <p>
            Planning a different journey? Use the{" "}
            <Link href="/global-travel/dog-passport-planner">Dog Passport Planner</Link>{" "}
            to organise your questions and the{" "}
            <Link href="/downloads/international-dog-travel-planner">printable international travel planner</Link>{" "}
            to record your route, contacts and bookings.
          </p>
        </div>
      </section>
    </EditorialPage>
  );
}

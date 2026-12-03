import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { downloadResources } from "@/data/download-resources";
import { site } from "@/data/site";
import { jsonLd, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ resource: string }> };
const worksheets = downloadResources.filter(({ topics }) => topics);

export const dynamicParams = false;

export function generateStaticParams() {
  return worksheets.map(({ slug }) => ({ resource: slug.split("/").at(-1)! }));
}

async function getResource(params: Props["params"]) {
  const { resource } = await params;
  const worksheet = worksheets.find(({ slug }) => slug === `/downloads/${resource}`);
  if (!worksheet) notFound();
  return worksheet;
}

export async function generateMetadata({ params }: Props) {
  const worksheet = await getResource(params);
  return pageMetadata(`Free ${worksheet.title} PDF`, worksheet.description, worksheet.slug.slice(1), {
    url: worksheet.image, width: 520, height: 736, alt: `${worksheet.title} worksheet preview`,
  });
}

export default async function Page({ params }: Props) {
  const worksheet = await getResource(params);
  const file = `/downloads/${worksheet.filename}`;
  return (
    <article>
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "DigitalDocument",
        name: worksheet.title,
        description: worksheet.description,
        url: `${site.url}${worksheet.slug}`,
        image: `${site.url}${worksheet.image}`,
        isAccessibleForFree: true,
        encoding: { "@type": "MediaObject", contentUrl: `${site.url}${file}`, encodingFormat: "application/pdf" },
      })}
      <section className="section">
        <div className="shell split">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/downloads">Downloads</Link>
            </nav>
            <h1>{worksheet.title}</h1>
            <p className="lead">{worksheet.description}</p>
            <div className="actions">
              <a href={file} className="button" download>Download free PDF</a>
              <Link href={file} className="button secondary">Open the PDF</Link>
            </div>
            <p>{worksheet.pageCount} pages, A4. Fill it in with a PDF reader that supports forms, or print a blank copy.</p>
          </div>
          <Image src={worksheet.image} alt={`${worksheet.title} worksheet preview`} width={520} height={736}
            sizes="(max-width: 760px) 65vw, 320px" preload
            style={{ width: "min(100%, 320px)", height: "auto", justifySelf: "center" }} />
        </div>
      </section>
      <section className="section">
        <div className="shell information-copy">
          {worksheet.topics?.map(({ title, text }) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
          <p><Link href={worksheet.relatedHref}>{worksheet.relatedLabel}</Link> for guidance while you fill it in.</p>
          <p><Link href="/downloads">Browse the other free dog care and travel downloads</Link>.</p>
        </div>
      </section>
    </article>
  );
}

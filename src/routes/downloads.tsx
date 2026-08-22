import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteShell";
import catalogueAsset from "@/assets/ak-engineering-catalogue.pdf.asset.json";

export const Route = createFileRoute("/downloads")({
  head: () => ({
    meta: [
      { title: "Downloads | AK Engineering Product Catalogue & Technical Data" },
      {
        name: "description",
        content:
          "Download the complete AK Engineering product catalogue for detailed specifications of our conveyor systems and custom automation machines.",
      },
      { property: "og:title", content: "Catalogue Downloads | AK Engineering" },
      {
        property: "og:description",
        content:
          "Access our comprehensive industrial product catalogue for conveyors, food-processing machines, and custom automation.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: DownloadsPage,
});

function DownloadsPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <p className="eyebrow">
          <span /> Downloads
        </p>
        <h1>AK Engineering catalogue.</h1>
        <p className="page-lead">
          Explore conveyors, processing machines and custom automation options in the complete
          catalogue.
        </p>
        <a className="button" href={catalogueAsset.url} download="AK-Engineering-Catalogue.pdf">
          Download PDF catalogue <span>↓</span>
        </a>
      </main>
      <SiteFooter />
    </>
  );
}

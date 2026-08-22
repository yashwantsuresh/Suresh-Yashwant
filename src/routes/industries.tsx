import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteShell";
import { IndustryShowcase } from "@/components/site/IndustryShowcase";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries Served | Conveyor & Automation Solutions | AK Engineering" },
      {
        name: "description",
        content:
          "We provide specialized conveyor and automation solutions for Food & Beverage, Packaging, Automotive, Pharmaceutical, and Warehousing sectors.",
      },
      { property: "og:title", content: "Industries Served | AK Engineering Automation" },
      {
        property: "og:description",
        content:
          "Industrial conveyors and custom machinery designed for hygiene, precision, and high uptime in production environments.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page industries-page">
        <p className="eyebrow">
          <span /> Industries served
        </p>
        <h1>Ready for the real world.</h1>
        <p className="page-lead">
          Solutions designed for production environments where hygiene, precision, durability and
          uptime matter.
        </p>
        <IndustryShowcase />
      </main>
      <SiteFooter />
    </>
  );
}

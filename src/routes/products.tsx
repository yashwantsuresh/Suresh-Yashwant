import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteShell";

const conveyors: [string, string][] = [
  ["Belt Conveyor", "/products/clean-belt-conveyor.webp"],
  ["Z-Type Conveyor", "/products/clean-incline-conveyor.webp"],
  ["Modular Conveyor", "/products/clean-modular-conveyor.webp"],
  ["Slat Conveyor", "/products/clean-slat-conveyor.webp"],
  ["Loading Conveyor", "/products/clean-loading-conveyor.webp"],
  ["Roller Conveyor", "/products/clean-roller-conveyor.webp"],
  ["Bucket Conveyor", "/products/clean-bucket-conveyor.webp"],
  ["Screw Conveyor", "/products/clean-screw-conveyor.webp"],
  ["Mobile Conveyor", "/products/clean-mobile-conveyor.webp"],
];

const spmAndKitchen: [string, string][] = [
  ["Spices Cleaning Machine", "/products/clean-spices-machine.webp"],
  ["Tamarind Processing Machine", "/products/clean-tamarind-machine.webp"],
  ["Cashew Grading Machine", "/products/clean-cashew-grading-machine.webp"],
  ["Amla Seed Removing Machine", "/products/clean-amla-seed-machine.webp"],
  ["Special Purpose Machines", "/products/clean-spices-machine.webp"], // placeholder or need spm specific
  ["Kitchen Equipment", "/products/clean-tamarind-machine.webp"], // placeholder or need kitchen specific
];

const components: [string, string][] = [
  ["Conveyor Belts", "/products/clean-conveyor-belts.webp"],
  ["Conveyor Rollers", "/products/clean-conveyor-rollers.webp"],
  ["Conveyor Guides", "/products/clean-conveyor-guides.webp"],
  ["Engineering Plastics", "/products/clean-engineering-plastics.webp"],
];

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Product Range | Industrial Conveyors, SPMs & Components | AK Engineering" },
      {
        name: "description",
        content:
          "Explore AK Engineering's range of belt, modular, slat, roller, and screw conveyors, plus custom SPMs and quality conveyor components built in Coimbatore.",
      },
      { property: "og:title", content: "Industrial Products | AK Engineering Conveyors & SPMs" },
      {
        property: "og:description",
        content:
          "Discover our specialized range of conveyors, food-processing machines, and high-performance components engineered for efficiency.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ProductsPage,
});

function ProductGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="catalogue-grid">
      {items.map(([name, photo]) => (
        <article key={name}>
          <div className="product-photo">
            <img src={photo} alt={name} />
          </div>
          <h2>{name}</h2>
          <a href="/contact">Discuss this solution →</a>
        </article>
      ))}
    </div>
  );
}

function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page products-page">
        <p className="eyebrow">
          <span /> Product range
        </p>
        <h1>Engineering Excellence in Every Machine.</h1>
        <p className="page-lead">
          Our products are grouped by their application: from heavy-duty conveyor systems to
          precision food-processing machinery and high-quality components.
        </p>

        <nav className="product-jump">
          <a href="#conveyors">
            Conveyors <span>{conveyors.length}</span>
          </a>
          <a href="#spm">
            SPM & Kitchen <span>{spmAndKitchen.length}</span>
          </a>
          <a href="#components">
            Components <span>{components.length}</span>
          </a>
        </nav>

        <section className="product-category" id="conveyors">
          <div className="product-category-head">
            <p className="eyebrow">
              <span /> 01 / Conveying Solutions
            </p>
            <h2>Conveyor Systems</h2>
            <p>
              Reliable material handling solutions designed for efficiency and durability across
              various industries.
            </p>
          </div>
          <ProductGrid items={conveyors} />
        </section>

        <section className="product-category" id="spm">
          <div className="product-category-head">
            <p className="eyebrow">
              <span /> 02 / Specialized Equipment
            </p>
            <h2>SPM & Kitchen Equipment</h2>
            <p>
              Custom-built Special Purpose Machines and high-performance commercial kitchen
              equipment for specialized workflows.
            </p>
          </div>
          <ProductGrid items={spmAndKitchen} />
        </section>

        <section className="product-category components-category" id="components">
          <div className="product-category-head">
            <p className="eyebrow">
              <span /> 03 / Component Range
            </p>
            <h2>Conveyor Components</h2>
            <p>
              High-quality belts, rollers, and guides ensuring smooth operation and long service
              life for your systems.
            </p>
          </div>
          <ProductGrid items={components} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

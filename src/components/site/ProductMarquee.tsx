import { Link } from "@tanstack/react-router";

const range: [string, string, "machines" | "components"][] = [
  ["Belt Conveyor", "/products/clean-belt-conveyor.webp", "machines"],
  ["Z-Type Conveyor", "/products/clean-incline-conveyor.webp", "machines"],
  ["Modular Conveyor", "/products/clean-modular-conveyor.webp", "machines"],
  ["Slat Conveyor", "/products/clean-slat-conveyor.webp", "machines"],
  ["Loading Conveyor", "/products/clean-loading-conveyor.webp", "machines"],
  ["Roller Conveyor", "/products/clean-roller-conveyor.webp", "machines"],
  ["Bucket Conveyor", "/products/clean-bucket-conveyor.webp", "machines"],
  ["Screw Conveyor", "/products/clean-screw-conveyor.webp", "machines"],
  ["Mobile Conveyor", "/products/clean-mobile-conveyor.webp", "machines"],
  ["Spices Cleaning Machine", "/products/clean-spices-machine.webp", "machines"],
  ["Tamarind Processing Machine", "/products/clean-tamarind-machine.webp", "machines"],
  ["Cashew Grading Machine", "/products/clean-cashew-grading-machine.webp", "machines"],
  ["Amla Seed Removing Machine", "/products/clean-amla-seed-machine.webp", "machines"],
  ["Conveyor Belts", "/products/clean-conveyor-belts.webp", "components"],
  ["Conveyor Rollers", "/products/clean-conveyor-rollers.webp", "components"],
  ["Conveyor Guides", "/products/clean-conveyor-guides.webp", "components"],
  ["Engineering Plastics", "/products/clean-engineering-plastics.webp", "components"],
];

export function ProductMarquee() {
  return (
    <div className="product-marquee">
      <div className="product-marquee-track">
        {[...range, ...range].map(([name, photo, category], index) => (
          <Link
            to="/products"
            hash={category}
            className="marquee-product"
            key={`${name}-${index}`}
            aria-hidden={index >= range.length || undefined}
            tabIndex={index >= range.length ? -1 : undefined}
          >
            <img src={photo} alt={index < range.length ? name : ""} />
            <span>
              <small>{category === "machines" ? "Machine" : "Component"}</small>
              <strong>{name}</strong>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

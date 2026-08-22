import { useRef } from "react";
import poompuharAsset from "@/assets/poompuhar-logo.png.asset.json";
import alphacraftAsset from "@/assets/alphacraft-logo.png.asset.json";
import maharajaAsset from "@/assets/majestic-maharaja-logo.png.asset.json";

const clients = [
  ["Poompuhar", poompuharAsset.url],
  ["Alphacraft", alphacraftAsset.url],
  ["Majestic Maharaja", maharajaAsset.url],
  ["Emerald", "/clients/emerald.webp"],
  ["Golden Spices", "/clients/golden-spices.webp"],
  ["Maharaja Textile", "MT"],
];

export function ClientCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const move = (direction: number) =>
    track.current?.scrollBy({
      left: direction * Math.min(track.current.clientWidth * 0.72, 360),
      behavior: "smooth",
    });
  return (
    <div className="client-carousel">
      <button
        type="button"
        className="client-control client-prev"
        onClick={() => move(-1)}
        aria-label="Previous clients"
      >
        ‹
      </button>
      <div className="client-track" ref={track}>
        {clients.map(([name, logo]) => (
          <article key={name}>
            <div className={`client-logo-circle${logo === "MT" ? " client-monogram" : ""}`}>
              {logo === "MT" ? (
                <span>
                  <b>M</b>
                  <i>T</i>
                </span>
              ) : (
                <img
                  src={logo}
                  alt={`${name} logo`}
                  style={{ objectFit: "contain", padding: "10px" }}
                />
              )}
            </div>
            <strong>{name}</strong>
          </article>
        ))}
      </div>
      <button
        type="button"
        className="client-control client-next"
        onClick={() => move(1)}
        aria-label="Next clients"
      >
        ›
      </button>
    </div>
  );
}

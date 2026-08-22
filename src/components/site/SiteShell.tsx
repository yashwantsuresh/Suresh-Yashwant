import { Link, useRouterState } from "@tanstack/react-router";

const links = [
  ["Home", "/"],
  ["Profile", "/profile"],
  ["Products", "/products"],
  ["Industries we serve", "/industries"],
  ["Downloads", "/downloads"],
  ["Contact Us", "/contact"],
] as const;

const conveyorLinks = [
  { name: "Belt Conveyor", img: "/products/clean-belt-conveyor.webp" },
  { name: "Z-Type Conveyor", img: "/products/clean-incline-conveyor.webp" },
  { name: "Modular Conveyor", img: "/products/clean-modular-conveyor.webp" },
  { name: "Slat Conveyor", img: "/products/clean-slat-conveyor.webp" },
  { name: "Roller Conveyor", img: "/products/clean-roller-conveyor.webp" },
  { name: "Loading Conveyor", img: "/products/clean-loading-conveyor.webp" },
];

const spmLinks = [
  { name: "Spices Cleaning Machine", img: "/products/clean-spices-machine.webp" },
  { name: "Tamarind Processing Machine", img: "/products/clean-tamarind-machine.webp" },
  { name: "Cashew Grading Machine", img: "/products/clean-cashew-grading-machine.webp" },
  { name: "Amla Seed Remover", img: "/products/clean-amla-seed-machine.webp" },
];

const componentLinks = [
  { name: "Conveyor Belts", img: "/products/clean-conveyor-belts.webp" },
  { name: "Conveyor Rollers", img: "/products/clean-conveyor-rollers.webp" },
  { name: "Conveyor Guides", img: "/products/clean-conveyor-guides.webp" },
  { name: "Engineering Plastics", img: "/products/clean-engineering-plastics.webp" },
];

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">
          <img
            className="brand-logo"
            src="/ak-engineering-logo-cropped.webp"
            alt="AK Engineering"
          />
        </Link>
        <nav>
          {links.map(([label, href]) =>
            label === "Products" ? (
              <div className="nav-products" key={href}>
                <Link className={pathname === href ? "active" : ""} to={href}>
                  Products <b>⌄</b>
                </Link>
                <div className="product-mega">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <small>Conveyor Systems</small>
                      <div className="mega-links">
                        {conveyorLinks.map((item) => (
                          <Link
                            to="/products"
                            hash="conveyors"
                            key={item.name}
                            className="mega-item"
                          >
                            <img src={item.img} alt={item.name} />
                            <span>
                              {item.name}
                              <i>↗</i>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="mega-col">
                      <small>SPM & Kitchen</small>
                      <div className="mega-links">
                        {spmLinks.map((item) => (
                          <Link to="/products" hash="spm" key={item.name} className="mega-item">
                            <img src={item.img} alt={item.name} />
                            <span>
                              {item.name}
                              <i>↗</i>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="mega-col">
                      <small>Components</small>
                      <div className="mega-links">
                        {componentLinks.map((item) => (
                          <Link
                            to="/products"
                            hash="components"
                            key={item.name}
                            className="mega-item"
                          >
                            <img src={item.img} alt={item.name} />
                            <span>
                              {item.name}
                              <i>↗</i>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Link className="mega-all" to="/products">
                    View full product range <span>→</span>
                  </Link>
                </div>
              </div>
            ) : (
              <Link
                className={`${pathname === href ? "active" : ""} ${label === "Contact Us" ? "nav-contact" : ""}`.trim()}
                to={href}
                key={href}
              >
                {label}
              </Link>
            ),
          )}
        </nav>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <div className="mobile-menu-links">
            {links.map(([label, href]) => (
              <Link className={pathname === href ? "active" : ""} to={href} key={href}>
                {label}
              </Link>
            ))}
            <div className="mobile-product-shortcuts">
              <Link to="/products" hash="conveyors">
                ↳ Conveyors
              </Link>
              <Link to="/products" hash="spm">
                ↳ SPM & Kitchen
              </Link>
              <Link to="/products" hash="components">
                ↳ Components
              </Link>
            </div>
          </div>
        </details>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ position: "relative", zIndex: 10 }}>
      <div className="brand footer-brand">
        <img
          className="brand-logo footer-logo"
          src="/ak-engineering-logo-cropped.webp"
          alt="AK Engineering"
        />
      </div>
      <div>
        <strong>Workshop</strong>
        <p>
          Pattanam Road, Sulur
          <br />
          Coimbatore, Tamil Nadu 641016
        </p>
        <a
          className="footer-map"
          href="https://maps.app.goo.gl/XhGj9A1rvhbnDDbm9"
          target="_blank"
          rel="noreferrer"
          style={{ display: "inline-block", position: "relative", zIndex: 11 }}
        >
          View on Google Maps ↗
        </a>
      </div>
      <div>
        <strong>Connect</strong>
        <p>
          <a
            href="tel:+919952551805"
            style={{ display: "inline-block", position: "relative", zIndex: 11 }}
          >
            +91 99525 51805
          </a>
          <br />
          <a
            href="mailto:akengineeringscbe@gmail.com"
            style={{ display: "inline-block", position: "relative", zIndex: 11 }}
          >
            akengineeringscbe@gmail.com
          </a>
        </p>
      </div>
      <div className="footer-social">
        <strong>Follow Us</strong>
        <a
          href="https://www.instagram.com/akengineeringscbe?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noreferrer"
          style={{ display: "flex", alignItems: "center", position: "relative", zIndex: 11 }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg"
            alt="Instagram"
            style={{ width: "16px", height: "16px", marginRight: "8px" }}
          />{" "}
          Instagram
        </a>
        <a
          href="https://www.linkedin.com/company/ak-engineeringscbe/"
          target="_blank"
          rel="noreferrer"
          style={{ display: "inline-block", position: "relative", zIndex: 11 }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
            alt="LinkedIn"
            style={{ width: "16px", height: "16px", marginRight: "8px", verticalAlign: "middle" }}
          />
          LinkedIn
        </a>
      </div>
      <p className="copyright">© 2026 AK Engineering</p>
    </footer>
  );
}

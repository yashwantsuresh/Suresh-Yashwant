import { useEffect, useState } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";

export function InteractionLayer() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const router = useRouter();
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const unsub = router.subscribe("onRendered", () => setRendered(true));
    setRendered((current) => current || router.state.status === "idle");
    return unsub;
  }, [router]);

  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    let frame = 0;

    const setup = () => {
      if (disposed) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.body.classList.add("page-ready");
      const revealTargets = document.querySelectorAll(
        "main section, main article, main .content-grid, main .catalogue-grid, main .profile-intro, main .profile-stats, main .industry-showcase, footer > *",
      );
      // Use data attributes (not className/style) so React-owned nodes are untouched.
      revealTargets.forEach((element, index) => {
        element.setAttribute("data-reveal", "");
        element.setAttribute("data-reveal-delay", String(Math.min(index % 4, 3)));
      });

      if (reduced) {
        revealTargets.forEach((element) => element.setAttribute("data-reveal", "visible"));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal", "visible");
              observer.unobserve(entry.target);
            }
          }),
        { threshold: 0.08, rootMargin: "0px 0px -45px" },
      );
      revealTargets.forEach((element) => observer.observe(element));

      const update = () => {
        const available = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(available > 0 ? (window.scrollY / available) * 100 : 0);
        setShowTop(window.scrollY > 520);
      };
      update();
      window.addEventListener("scroll", update, { passive: true });

      cleanup = () => {
        observer.disconnect();
        window.removeEventListener("scroll", update);
        document.body.classList.remove("page-ready");
      };
    };

    // Wait until the route subtree has rendered/hydrated before touching the DOM.
    if (!rendered) return undefined;
    frame = window.setTimeout(setup, 0);

    return () => {
      disposed = true;
      window.clearTimeout(frame);
      cleanup?.();
    };
  }, [pathname, rendered]);

  return (
    <>
      <button
        className={`back-to-top${showTop ? " visible" : ""}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}

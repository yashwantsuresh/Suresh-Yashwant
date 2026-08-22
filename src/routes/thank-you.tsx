import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteShell";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title: "Thank You | AK Engineering Enquiry Received" },
      {
        name: "description",
        content:
          "Your enquiry has reached the AK Engineering team. We will review your requirement and contact you shortly.",
      },
      { property: "og:title", content: "Enquiry Received | AK Engineering" },
      {
        property: "og:description",
        content: "Thanks for contacting AK Engineering — our team will be in touch soon.",
      },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page thank-you-page">
        <p className="eyebrow">
          <span /> Enquiry received
        </p>
        <h1>
          Thank you.
          <br />
          We’ll be in touch.
        </h1>
        <p className="page-lead">
          Your requirement has been sent to AK Engineering. Our team will review the details and
          contact you shortly.
        </p>
        <div className="thank-you-actions">
          <a className="button" href="/">
            Back to home <span>↗</span>
          </a>
          <a className="text-link" href="tel:+919952551805">
            Call +91 99525 51805
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

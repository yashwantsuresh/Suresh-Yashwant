import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site/SiteShell";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact AK Engineering | Get a Quote for Conveyors & Automation" },
      {
        name: "description",
        content:
          "Contact AK Engineering in Coimbatore for industrial conveyor enquiries and custom machine quotes. Our team is ready to discuss your production needs.",
      },
      { property: "og:title", content: "Contact AK Engineering | Enquiry & Support" },
      {
        property: "og:description",
        content:
          "Let's build the line that moves your business. Contact us for custom conveyor and automation engineering in Coimbatore.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <p className="eyebrow">
          <span /> Project enquiries
        </p>
        <h1>Let’s build the right line.</h1>
        <p className="page-lead">
          Tell us what you need to move, sort or automate. We’ll help define the right conveyor or
          custom machine approach.
        </p>
        <div className="contact-page-layout">
          <div className="contact-page-card">
            <div>
              <strong>Call us</strong>
              <a href="tel:+919952551805">+91 99525 51805</a>
            </div>
            <div>
              <strong>Email us</strong>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=akengineeringscbe@gmail.com&su=AK%20Engineering%20Enquiry"
                target="_blank"
                rel="noreferrer"
              >
                akengineeringscbe@gmail.com
              </a>
            </div>
            <div>
              <strong>Workshop</strong>
              <p>Pattanam Road, Sulur, Coimbatore, Tamil Nadu 641016</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

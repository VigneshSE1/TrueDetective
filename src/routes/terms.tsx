import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { legalDisclaimer } from "@/lib/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const title = "Terms & Conditions | TRUE DETECTIVE, Chennai";
const description =
  "The terms on which TRUE DETECTIVE provides private investigation and corporate intelligence services.";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/terms",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ]),
      ],
    }),
  component: Terms,
});

const sections = [
  {
    heading: "Lawful services only",
    body: [legalDisclaimer],
  },
  {
    heading: "Scope of each assignment",
    body: [
      "The scope, approach and likely effort of each assignment are explained to you during the first confidential consultation, before any work begins.",
    ],
  },
  {
    heading: "Findings and timelines",
    body: [
      "We report what we are able to verify. We cannot promise a particular outcome. Timelines, including our aim to deliver confidential findings within three weeks, are estimates that depend on the assignment.",
    ],
  },
  {
    heading: "Use of our reports",
    body: [
      "Reports are prepared for the client who commissioned them and are confidential. They should not be shared or published in a way that breaches another person's legal rights.",
    ],
  },
  {
    heading: "Website content",
    body: [
      "Case studies on this website are anonymised and shared for illustration. Testimonials are published with the clients' permission. Information on this website is general and is not legal advice.",
    ],
  },
  {
    heading: "Governing law",
    body: ["These terms are governed by the laws of India."],
  },
];

function Terms() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The basis on which TRUE DETECTIVE provides its services."
      />
      <section className="section-y">
        <div className="container-td max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-lg leading-relaxed text-muted-foreground">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

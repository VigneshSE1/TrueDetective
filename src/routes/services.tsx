import { createFileRoute } from "@tanstack/react-router";
import {
  PageHero,
  CtaRow,
  ConfidentialityBanner,
  SectionHeading,
  ServicesGrid,
} from "@/components/site/Blocks";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const title = "Private Detective Services in Chennai | TRUE DETECTIVE";
const description =
  "Private detective services in Chennai: pre and post-matrimonial investigation, employee background verification, corporate and fraud investigation, missing person tracing and surveillance.";

export const Route = createFileRoute("/services")({
  head: () => pageHead({ title, description, path: "/services", jsonLd: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])] }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Our Investigation Services"
        description="Professional investigation and intelligence solutions for personal, legal and corporate requirements."
      >
        <CtaRow onDark />
      </PageHero>

      <section className="section-y">
        <div className="container-td">
          <ServicesGrid headingLevel="h2" />
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading
            align="center"
            eyebrow="Next step"
            title="Not sure which service applies to your situation?"
            subtitle="Share a brief outline of your requirement and our team will advise on the appropriate approach."
          />
          <div className="mt-10 flex justify-center">
            <CtaRow />
          </div>
        </div>
      </section>

      <ConfidentialityBanner />
    </>
  );
}

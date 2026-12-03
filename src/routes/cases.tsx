import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaRow, ConfidentialityBanner } from "@/components/site/Blocks";
import { CaseExamplesSection } from "@/components/site/Testimonials";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const title = "Case Studies | Private Detective Agency in Chennai | TRUE DETECTIVE";
const description =
  "Case studies from a private detective agency in Chennai: matrimonial, employee and surveillance investigations, with details removed for privacy.";

export const Route = createFileRoute("/cases")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/cases",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "From Our Cases", path: "/cases" },
        ]),
      ],
    }),
  component: Cases,
});

function Cases() {
  return (
    <>
      <PageHero
        eyebrow="From Our Cases"
        title="Real Assignments, Real Facts"
        description="How we worked on real matters, what we were told and what we found, with every identifying detail removed."
      >
        <CtaRow onDark />
      </PageHero>

      <CaseExamplesSection />

      <ConfidentialityBanner />
    </>
  );
}

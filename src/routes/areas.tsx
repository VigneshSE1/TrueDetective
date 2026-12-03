import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaRow, ConfidentialityBanner, SectionHeading } from "@/components/site/Blocks";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { DistrictMap } from "@/components/site/DistrictMap";

const title = "Areas We Serve in Chennai | Detective Agency | TRUE DETECTIVE";
const description =
  "Private detective agency in Chennai taking confidential investigation assignments across Chennai and all districts of Tamil Nadu.";

export const Route = createFileRoute("/areas")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/areas",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/areas" },
        ]),
      ],
    }),
  component: Areas,
});

const nearbyServices = [
  "Pre-matrimonial and post-matrimonial investigation",
  "Employee background verification",
  "Corporate and fraud investigation",
  "Missing person tracing",
  "Surveillance",
];

function Areas() {
  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="Areas We Serve in Chennai"
        description="A private detective agency based in Kolathur, taking confidential assignments across Chennai and Tamil Nadu."
      >
        <CtaRow onDark />
      </PageHero>

      <section className="border-b border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading
            eyebrow="Across the state"
            title="Detective services across all districts of Tamil Nadu"
            subtitle="Based in Chennai, we take confidential assignments across Tamil Nadu. Point to a district on the map or in the list to find it."
          />
          <div className="mt-12">
            <DistrictMap />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-td section-y grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="What we handle" title="The same services, wherever in Chennai" />
            <ul className="mt-8 space-y-3">
              {nearbyServices.map((s) => (
                <li key={s} className="flex gap-3 text-base">
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-card p-7">
            <p className="eyebrow">Our office</p>
            <p className="mt-3 text-lg leading-relaxed text-foreground">{site.addressDisplay}</p>
            <p className="mt-3 text-muted-foreground">
              We also take assignments in other parts of Tamil Nadu, depending on the requirement.
            </p>
            <div className="mt-6">
              <CtaRow />
            </div>
          </div>
        </div>
      </section>

      <ConfidentialityBanner />
    </>
  );
}

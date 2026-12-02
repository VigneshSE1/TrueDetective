import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero, CtaRow, ConfidentialityBanner, SectionHeading } from "@/components/site/Blocks";
import { serviceAreas, site } from "@/lib/site";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const title = "Areas We Serve in Chennai | Detective Agency | TRUE DETECTIVE";
const description =
  "TRUE DETECTIVE is a private detective agency in Chennai. We take confidential investigation assignments across T. Nagar, Anna Nagar, Adyar, Velachery, Tambaram, OMR, Porur, Mylapore, Chromepet, Nungambakkam and Kolathur.";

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

      <section className="section-y">
        <div className="container-td">
          <SectionHeading
            eyebrow="Across the city"
            title="Detective and investigation services near you"
            subtitle="Wherever you are in Chennai, you can start with a confidential conversation. Our team plans each assignment around the area where the work needs to happen."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <li key={area}>
                <Link
                  to="/contact"
                  className="group flex h-full items-start gap-4 rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-elegant"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy text-accent ring-1 ring-accent/50">
                    <MapPin className="size-5" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-semibold text-foreground">
                      {area}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      Private detective and investigation services in {area}, Chennai.
                    </span>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-foreground group-hover:text-accent">
                      Talk to us <ArrowRight className="size-3.5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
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

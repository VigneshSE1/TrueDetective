import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaRow, ConfidentialityBanner, SectionHeading } from "@/components/site/Blocks";
import { FaqList } from "@/components/site/FaqList";
import { RichText } from "@/components/site/Rich";
import { services, site } from "@/lib/site";
import { districtInfoBySlug, type CityPage as City } from "@/lib/locations";

/** Page for a city we serve from Chennai (Coimbatore, Madurai). Content lives in lib/locations.ts. */
export function CityPage({ city }: { city: City }) {
  return (
    <>
      <PageHero eyebrow={`Serving ${city.name}`} title={city.h1} description={city.hero}>
        <CtaRow onDark />
      </PageHero>

      <section className="section-y">
        <div className="container-td grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="rule-accent space-y-5 text-lg leading-relaxed text-muted-foreground">
            {city.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="rounded-lg border border-border bg-card p-7">
            <p className="eyebrow">Areas in {city.name}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {city.localities.map((l) => (
                <li
                  key={l}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium"
                >
                  {l}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Our office is at {site.addressDisplay}. We serve {city.name} from there and have no
              branch in {city.name}.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading
            eyebrow={`Investigation in ${city.name}`}
            title={`Detective agency services in ${city.name}: where checking the facts matters`}
            subtitle="Situations where families and businesses here ask us to verify or investigate."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {city.contexts.map((c) => {
              const svc = services.find((s) => s.slug === c.service);
              return (
                <article key={c.title} className="rounded-lg border border-border bg-card p-7">
                  <h3 className="text-xl">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{c.text}</p>
                  {svc && (
                    <Link
                      to="/services/$slug"
                      params={{ slug: svc.slug }}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent"
                    >
                      {svc.title} <ArrowRight className="size-4" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-td">
          <SectionHeading
            eyebrow="How it works"
            title={`How we work for clients in ${city.name}`}
            subtitle="Remote where it can be, on the ground where it must be."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {city.howWeWork.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-border bg-card p-6">
                <span className="font-display text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-td section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQs" title={`Questions from clients in ${city.name}`} />
            <p className="mt-8 text-sm text-muted-foreground">
              More questions? See our general <RichText text="[FAQs](/faqs)" /> or{" "}
              <RichText text="[contact us](/contact)" />.
            </p>
          </div>
          <FaqList items={city.faqs} idPrefix={city.slug} />
        </div>
      </section>

      <section className="section-y">
        <div className="container-td">
          <p className="eyebrow">Nearby</p>
          <h2 className="mt-3 text-2xl">Other districts we serve around {city.name}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {city.nearby.map((slug) => {
              const info = districtInfoBySlug(slug);
              if (!info) return null;
              return (
                <li key={slug}>
                  <Link
                    to="/areas/$district"
                    params={{ district: slug }}
                    className="inline-flex rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    {info.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to="/areas"
                className="inline-flex rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                All Tamil Nadu districts
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <ConfidentialityBanner />
    </>
  );
}

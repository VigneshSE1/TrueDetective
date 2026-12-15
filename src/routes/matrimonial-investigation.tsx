import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartCrack, HeartHandshake } from "lucide-react";
import {
  PageHero,
  CtaRow,
  ConfidentialityBanner,
  SectionHeading,
  Slideshow,
  serviceImages,
} from "@/components/site/Blocks";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { serviceInfographics } from "@/lib/service-infographics";

const title = "Matrimonial Detective Agency in Chennai | TRUE DETECTIVE";
const description =
  "Matrimonial detective agency in Chennai: confidential pre-matrimonial verification and discreet post-matrimonial investigation.";

export const Route = createFileRoute("/matrimonial-investigation")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/matrimonial-investigation",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Matrimonial Investigation", path: "/matrimonial-investigation" },
        ]),
      ],
    }),
  component: Matrimonial,
});

const cards = [
  {
    icon: HeartHandshake,
    title: "Pre-Matrimonial Investigation in Chennai",
    to: "/services/$slug",
    slug: "pre-matrimonial-verification",
    text: "Before you commit to a family, we confirm what you have been told: identity and age, education, employment and income, family background, character and habits, previous relationships and residence.",
  },
  {
    icon: HeartCrack,
    title: "Post-Matrimonial Investigation in Chennai",
    to: "/services/$slug",
    slug: "post-marriage-investigation",
    text: "When a spouse's behaviour changes, or facts promised before marriage turn out to be untrue, we establish what is actually happening, lawfully and with complete discretion.",
  },
] as const;

function Matrimonial() {
  return (
    <>
      <PageHero
        eyebrow="Matrimonial Investigation"
        title="Matrimonial Detective Agency in Chennai"
        description="A matrimonial detective agency for families who want to decide on facts, before a marriage and after it."
      >
        <CtaRow onDark />
      </PageHero>

      <section className="section-y">
        <div className="container-td">
          <SectionHeading
            eyebrow="Two ways we help"
            title="Pre- and post-matrimonial investigation: before the wedding or after it"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {cards.map((c) => (
              <article
                key={c.slug}
                className="flex flex-col rounded-lg border border-border bg-card p-8 shadow-sm"
              >
                <Slideshow
                  plain
                  interval={6000}
                  className="mb-6"
                  slides={[
                    {
                      src: serviceImages[c.slug] ?? "",
                      alt: `${c.title} illustration`,
                      caption: c.title,
                    },
                    ...serviceInfographics(c.slug, c.title.replace(" in Chennai", "")).map((g) => ({
                      ...g,
                      caption: g.alt,
                    })),
                  ]}
                />
                <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-accent ring-1 ring-accent/50">
                  <c.icon className="size-7" strokeWidth={1.6} />
                </span>
                <h2 className="mt-6 text-xl">{c.title}</h2>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                  {c.text}
                </p>
                <Link
                  to={c.to}
                  params={{ slug: c.slug }}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-foreground uppercase hover:text-accent"
                >
                  What we cover
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading
            align="center"
            eyebrow="Next step"
            title="Talk to us in confidence"
            subtitle="Share a brief outline of your situation. Everything you tell us stays private."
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

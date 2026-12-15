import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, ConfidentialityBanner, SectionHeading } from "@/components/site/Blocks";
import { FaqList } from "@/components/site/FaqList";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { tamilPageBySlug } from "@/lib/tamil-pages";
import { site, whatsappLink } from "@/lib/site";
import { breadcrumbJsonLd, faqPageJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ta/$slug")({
  loader: ({ params }) => {
    const page = tamilPageBySlug(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return pageHead({ title: "TRUE DETECTIVE", description: "", path: "/" });
    const { page } = loaderData;
    const path = `/ta/${page.slug}`;
    const english = `/services/${page.englishSlug}`;
    return pageHead({
      title: `${page.title} | TRUE DETECTIVE`,
      description: page.description,
      path,
      alternates: [
        { hreflang: "ta-IN", path },
        { hreflang: "en-IN", path: english },
        { hreflang: "x-default", path: english },
      ],
      jsonLd: [
        faqPageJsonLd(page.faqs),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.title.split(" | ")[0] ?? page.title, path },
        ]),
      ],
    });
  },
  notFoundComponent: () => (
    <section className="section-y">
      <div className="container-td max-w-xl text-center">
        <h1 className="text-3xl">Page not found</h1>
        <Link to="/services" className="mt-8 inline-block font-semibold text-accent">
          View all services
        </Link>
      </div>
    </section>
  ),
  component: TamilPage,
});

function TamilPage() {
  const { page } = Route.useLoaderData();
  return (
    <div lang="ta">
      <PageHero eyebrow="TRUE DETECTIVE" title={page.h1} description={page.intro[0] ?? ""}>
        <Button asChild variant="accent" size="xl">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" /> வாட்ஸ்அப்பில் தொடர்பு கொள்ளுங்கள்
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          size="xl"
          className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10"
        >
          <a href={`tel:+${site.whatsappNumber}`}>அழைக்கவும்: {site.phoneDisplay}</a>
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-td grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="rule-accent space-y-5 text-lg leading-relaxed text-muted-foreground">
            {page.intro.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
            {page.note && <p>{page.note}</p>}
          </div>
          <div className="rounded-lg border border-border bg-card p-7">
            <p className="eyebrow">{page.listTitle}</p>
            <ul className="mt-4 space-y-3">
              {page.list.map((it) => (
                <li key={it} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading title={page.stepsTitle} />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {page.steps.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-border bg-card p-6">
                <span className="font-display text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y">
        <div className="container-td grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="அடிக்கடி கேட்கப்படும் கேள்விகள்" />
          <FaqList items={page.faqs} idPrefix={`ta-${page.slug}`} />
        </div>
      </section>

      <div className="container-td pb-12 text-sm text-muted-foreground" lang="en-IN">
        <Link
          to="/services/$slug"
          params={{ slug: page.englishSlug }}
          className="font-medium text-accent underline underline-offset-2"
        >
          Read this page in English: {page.englishName}
        </Link>
      </div>

      <ConfidentialityBanner />
    </div>
  );
}

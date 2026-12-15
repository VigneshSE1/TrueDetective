import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaRow, ConfidentialityBanner } from "@/components/site/Blocks";
import { blogPosts, formatPostDate } from "@/lib/blog-posts";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const title = "Blog: Private Investigation Guides | TRUE DETECTIVE";
const description =
  "Plain-language guides from a private detective agency in Chennai: verifying a groom or bride, the law, costs and how to avoid fake agencies.";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      title,
      description,
      path: "/blog",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]),
      ],
    }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Guides to Private Investigation in Tamil Nadu"
        description="Practical, plain-language articles on verification, the law and choosing an agency."
      >
        <CtaRow onDark />
      </PageHero>

      <section className="section-y">
        <div className="container-td grid gap-6 md:grid-cols-2">
          {blogPosts.map((p) => (
            <article
              key={p.slug}
              className="flex flex-col rounded-lg border border-border bg-card p-7"
            >
              <p className="text-xs text-muted-foreground">
                {formatPostDate(p.published)} · {p.readMinutes} min read
              </p>
              <h2 className="mt-3 text-xl leading-snug">
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="hover:text-accent">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.description}</p>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Read the article <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <ConfidentialityBanner />
    </>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaRow, ConfidentialityBanner } from "@/components/site/Blocks";
import { RichText } from "@/components/site/Rich";
import { blogPostBySlug, blogPosts, formatPostDate } from "@/lib/blog-posts";
import { services } from "@/lib/site";
import { articleJsonLd, breadcrumbJsonLd, faqPageJsonLd, pageHead } from "@/lib/seo";
import { FaqList } from "@/components/site/FaqList";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return pageHead({ title: "Blog | TRUE DETECTIVE", description: "", path: "/blog" });
    const { post } = loaderData;
    const path = `/blog/${post.slug}`;
    return pageHead({
      title: post.seoTitle ?? `${post.title} | TRUE DETECTIVE`,
      description: post.description,
      path,
      ogType: "article",
      jsonLd: [
        articleJsonLd(post),
        ...(post.faqs ? [faqPageJsonLd(post.faqs)] : []),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ]),
      ],
    });
  },
  notFoundComponent: () => (
    <section className="section-y">
      <div className="container-td max-w-xl text-center">
        <h1 className="text-3xl">Article not found</h1>
        <Link to="/blog" className="mt-8 inline-flex items-center gap-2 font-semibold text-accent">
          All articles <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  ),
  component: Post,
});

function Post() {
  const { post } = Route.useLoaderData();
  const related = services.filter((s) => post.services.includes(s.slug));
  const others = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <PageHero
        eyebrow={`${formatPostDate(post.published)} · ${post.readMinutes} min read`}
        title={post.title}
        description={post.description}
      />

      <article className="section-y">
        <div className="container-td max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
          {post.body.map((b, i) => {
            if (b.t === "h2")
              return (
                <h2 key={i} className="!mt-10 text-2xl text-foreground sm:text-3xl">
                  {b.text}
                </h2>
              );
            if (b.t === "h3")
              return (
                <h3 key={i} className="!mt-8 text-xl text-foreground sm:text-2xl">
                  {b.text}
                </h3>
              );
            if (b.t === "p")
              return (
                <p key={i}>
                  <RichText text={b.text} />
                </p>
              );
            const List = b.t === "ul" ? "ul" : "ol";
            return (
              <List
                key={i}
                className={
                  b.t === "ul" ? "list-disc space-y-2 pl-6" : "list-decimal space-y-2 pl-6"
                }
              >
                {b.items.map((it) => (
                  <li key={it}>
                    <RichText text={it} />
                  </li>
                ))}
              </List>
            );
          })}

          {post.faqs && (
            <div className="!mt-10">
              <h2 className="mb-4 text-2xl text-foreground sm:text-3xl">
                Frequently asked questions
              </h2>
              <FaqList items={post.faqs} idPrefix="post" />
            </div>
          )}

          <p className="!mt-10 border-t border-border pt-6 text-sm">
            This article is general information, not legal advice.
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-surface">
          <div className="container-td section-y">
            <p className="eyebrow">Related services</p>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug} className="rounded-lg border border-border bg-card p-6">
                  <h3 className="text-lg">
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="hover:text-accent"
                    >
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </li>
              ))}
            </ul>
            {others.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow">More from the blog</p>
                <ul className="mt-4 space-y-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        to="/blog/$slug"
                        params={{ slug: o.slug }}
                        className="font-medium text-accent underline underline-offset-2"
                      >
                        {o.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      <ConfidentialityBanner />
    </>
  );
}

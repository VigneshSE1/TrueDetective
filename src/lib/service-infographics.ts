// "Why this service" and "What we cover" pictures for each service page, from
// src/assets/services/<slug>-why.svg and <slug>-cover.svg.
const files = import.meta.glob("../assets/services/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export type Infographic = { src: string; alt: string };

export function serviceInfographics(slug: string, title: string): Infographic[] {
  return [
    { kind: "why", alt: `Why ${title} in Chennai: who it helps` },
    { kind: "cover", alt: `What we cover in ${title}, Chennai` },
  ].flatMap(({ kind, alt }) => {
    const src = files[`../assets/services/${slug}-${kind}.svg`];
    return src ? [{ src, alt }] : [];
  });
}

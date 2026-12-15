import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, CtaRow, ConfidentialityBanner, SectionHeading } from "@/components/site/Blocks";
import { services, site } from "@/lib/site";
import { districtInfo, districtInfoBySlug, districtSlug, cityBySlug } from "@/lib/locations";
import { breadcrumbJsonLd, pageHead, placeServiceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/areas_/$district")({
  loader: ({ params }) => {
    // Coimbatore and Madurai have their own, longer pages.
    const city = cityBySlug(params.district);
    if (city) throw redirect({ to: city.path as "/", statusCode: 301 });
    const info = districtInfoBySlug(params.district);
    if (!info) throw notFound();
    return { info };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return pageHead({
        title: "Areas We Serve | TRUE DETECTIVE",
        description: "",
        path: "/areas",
      });
    const { info } = loaderData;
    const path = `/areas/${districtSlug(info.name)}`;
    const title = `Detective Agency in ${info.name} | TRUE DETECTIVE`;
    const description =
      info.name === "Chennai"
        ? "Private detective agency in Chennai, based in Kolathur: matrimonial, employee, corporate and personal investigations across the city."
        : `Private detective services for clients in ${info.name} (${info.seat}): matrimonial, employee and business checks. Serving from our Chennai office.`;
    return pageHead({
      title,
      description,
      path,
      jsonLd: [
        placeServiceJsonLd({
          name: `Private investigation services for clients in ${info.name}`,
          path,
          description,
          place: `${info.name} district`,
          placeType: "AdministrativeArea",
        }),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/areas" },
          { name: info.name, path },
        ]),
      ],
    });
  },
  notFoundComponent: () => (
    <section className="section-y">
      <div className="container-td max-w-xl text-center">
        <h1 className="text-3xl">District not found</h1>
        <p className="mt-4 text-muted-foreground">See every district we serve on our areas page.</p>
        <Link to="/areas" className="mt-8 inline-flex items-center gap-2 font-semibold text-accent">
          Areas we serve <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  ),
  component: District,
});

function District() {
  const { info } = Route.useLoaderData();
  const isHome = info.name === "Chennai";
  const sameRegion = districtInfo.filter((x) => x.region === info.region && x.name !== info.name);

  return (
    <>
      <PageHero
        eyebrow={info.region}
        title={`Detective Agency in ${info.name}`}
        description={
          isHome
            ? "TRUE DETECTIVE is based in Kolathur, Chennai, and takes confidential assignments across the city."
            : `Confidential investigations for clients in ${info.name} district, handled by TRUE DETECTIVE from our office in Chennai.`
        }
      >
        <CtaRow onDark />
      </PageHero>

      <section className="section-y">
        <div className="container-td grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="rule-accent space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              {info.name} is {info.profile}
            </p>
            {isHome ? (
              <p>
                Our office is at {site.addressDisplay}. Clients come to us from across the city, and
                we also serve the rest of Tamil Nadu.
              </p>
            ) : (
              <p>
                We serve clients in {info.name} from our office in Kolathur, Chennai. We do not have
                a branch in {info.name}. Consultations take place by phone or WhatsApp, record and
                online checks are done from our office, and field enquiries in {info.name} are
                arranged as each assignment requires.
              </p>
            )}
          </div>
          <div className="rounded-lg border border-border bg-card p-7">
            <p className="eyebrow">{isHome ? "Neighbourhoods" : "Main towns"}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {info.places.map((p) => (
                <li
                  key={p}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium"
                >
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">District seat: {info.seat}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="container-td section-y">
          <SectionHeading
            eyebrow={`Investigation in ${info.name}`}
            title={`Where checking the facts matters in ${info.name}`}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {info.angles.map((a) => {
              const svc = services.find((s) => s.slug === a.service);
              return (
                <article key={a.text} className="rounded-lg border border-border bg-card p-7">
                  <p className="leading-relaxed text-foreground">{a.text}</p>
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
          <p className="eyebrow">{info.region}</p>
          <h2 className="mt-3 text-2xl">Other districts we serve in this region</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {sameRegion.map((x) => {
              const slug = districtSlug(x.name);
              return (
                <li key={slug}>
                  <Link
                    to="/areas/$district"
                    params={{ district: slug }}
                    className="inline-flex rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    {x.name}
                  </Link>
                </li>
              );
            })}
            {(info.region === "Kongu (western) Tamil Nadu" ||
              info.region === "Southern Tamil Nadu") && (
              <li>
                <Link
                  to={
                    info.region === "Southern Tamil Nadu"
                      ? "/detective-agency-madurai"
                      : "/detective-agency-coimbatore"
                  }
                  className="inline-flex rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  {info.region === "Southern Tamil Nadu" ? "Madurai" : "Coimbatore"}
                </Link>
              </li>
            )}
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

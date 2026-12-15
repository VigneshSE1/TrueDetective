import { createFileRoute } from "@tanstack/react-router";
import { CityPage } from "@/components/site/CityPage";
import { cityBySlug } from "@/lib/locations";
import { breadcrumbJsonLd, faqPageJsonLd, pageHead, placeServiceJsonLd } from "@/lib/seo";

const city = cityBySlug("coimbatore")!;

export const Route = createFileRoute("/detective-agency-coimbatore")({
  head: () =>
    pageHead({
      title: city.title,
      description: city.description,
      path: city.path,
      jsonLd: [
        placeServiceJsonLd({
          name: `Private investigation services for clients in ${city.name}`,
          path: city.path,
          description: city.description,
          place: city.name,
        }),
        faqPageJsonLd(city.faqs),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/areas" },
          { name: city.name, path: city.path },
        ]),
      ],
    }),
  component: () => <CityPage city={city} />,
});

import seo from "@/data/seo.json";

export const SITE_URL = seo.site;

export function getRouteSeo(routePath) {
  return seo.routes.find((r) => r.path === routePath) || null;
}

export function getRouteMetadata(routePath) {
  const r = getRouteSeo(routePath);
  if (!r) return {};

  const url = r.path === "/" ? `${seo.site}/` : `${seo.site}${r.path}`;
  const ogImage = r.og ? `${seo.site}${r.og}` : `${seo.site}/og/home.jpg`;

  return {
    title: {
      absolute: r.title,
    },
    description: r.description,
    alternates: {
      canonical: url,
    },
    robots: r.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
    openGraph: {
      type: "website",
      siteName: "PramIQ Technologies",
      locale: "en_IN",
      url,
      title: r.title,
      description: r.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: r.heading || r.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: r.title,
      description: r.description,
      images: [ogImage],
    },
  };
}

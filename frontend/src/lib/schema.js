import { CONTACT, FRAMEWORKS, SECTORS, TEAM } from "@/data/content";

export const SITE_URL = "https://www.pramiq.in";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/about/team/avinash-srivastava#person`;

export function organizationSchema() {
  const founder = TEAM[0];
  const knowsAbout = [
    ...FRAMEWORKS.map((f) => f.name),
    ...SECTORS.map((s) => s.name),
    "AI-enabled infrastructure inspection",
    "Decision Support Systems (DSS)",
    "Geospatial AI",
    "Computer Vision",
    "LiDAR and drone analytics",
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "PramIQ Technologies Private Limited",
    alternateName: "PramIQ",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/pramiq-logo-live.webp`,
    slogan: "Intelligence, Quantified.",
    description:
      "Founder-led deep-tech startup building AI-enabled products (InspectionIQ) and AI-enabled Decision Support Systems, headquartered in Noida, Uttar Pradesh, India.",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    // TODO(human): add foundingDate (ISO YYYY-MM-DD) once confirmed
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "NetEdge Tower, C - 56/39, C Block, Phase 2, Industrial Area, Sector 62",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201309",
      addressCountry: "IN",
    },
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: founder.name,
      jobTitle: founder.role,
      url: `${SITE_URL}/about/team/${founder.slug}`,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      "Worldwide",
    ],
    knowsAbout,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT.email,
        telephone: CONTACT.phone,
        areaServed: ["IN", "Worldwide"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    // TODO(human): add LinkedIn company URL to sameAs once created
    sameAs: [
      "https://x.com/PramIQTech",
      "https://www.youtube.com/@PramIQTechnologies",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "PramIQ Technologies",
    url: SITE_URL,
    publisher: {
      "@id": ORG_ID,
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function softwareApplicationSchema(framework) {
  const path = framework.product
    ? `/products/${framework.slug}`
    : `/frameworks/${framework.slug}`;
  const url = `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: framework.name,
    description: `${framework.tagline} ${framework.coreCapability}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url,
    provider: {
      "@id": ORG_ID,
    },
  };
}

export function sectorServiceSchema(sector) {
  const url = `${SITE_URL}/sectors/${sector.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${sector.name} — AI-Enabled Infrastructure Intelligence`,
    description: sector.summary,
    url,
    provider: {
      "@id": ORG_ID,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      "Worldwide",
    ],
    serviceType: sector.frameworks.join(", "),
  };
}

export function personSchema(member) {
  const url = `${SITE_URL}/about/team/${member.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${url}#person`,
    name: member.name,
    jobTitle: member.role,
    worksFor: {
      "@id": ORG_ID,
    },
    image: `${SITE_URL}${member.image}`,
    url,
  };
}

export function aboutPageSchema() {
  const url = `${SITE_URL}/about`;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    name: "About PramIQ: Founder-Led Deep-Tech in Noida",
    description:
      "An agile, founder-led deep-tech startup in Noida, India, building AI-enabled products and decision support systems with computer vision and GeoAI.",
    url,
    about: {
      "@id": ORG_ID,
    },
    isPartOf: {
      "@id": WEBSITE_ID,
    },
  };
}

export function contactPageSchema() {
  const url = `${SITE_URL}/contact`;
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#webpage`,
    name: "Contact PramIQ Sales | AI Inspection Solutions",
    description:
      "Talk to PramIQ about InspectionIQ, custom AI solutions or partnerships. Our Noida sales team replies within 24 business hours: sales@pramiq.in.",
    url,
    mainEntity: {
      "@id": ORG_ID,
    },
    isPartOf: {
      "@id": WEBSITE_ID,
    },
  };
}

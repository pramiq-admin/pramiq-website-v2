export const LEGAL_DOCS = [
  { slug: "privacy-notice", key: "PrivacyNotice", path: "/legal/privacy-notice", label: "Privacy Notice" },
  { slug: "cookie-policy", key: "CookiePolicy", path: "/legal/cookie-policy", label: "Cookie Policy" },
  { slug: "grievance-redressal", key: "GrievanceRedressal", path: "/legal/grievance-redressal", label: "Grievance Redressal" },
];

export const LEGAL_ROUTES = LEGAL_DOCS.map((d) => d.path);

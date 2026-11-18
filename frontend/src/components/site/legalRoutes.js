export const LEGAL_DOCS = [
  { slug: "privacy-notice", key: "PrivacyNotice", path: "/legal/privacy-notice", label: "Privacy Notice" },
  { slug: "cookie-policy", key: "CookiePolicy", path: "/legal/cookie-policy", label: "Cookie Policy" },
  { slug: "terms-and-disclaimer", key: "TermsDisclaimer", path: "/legal/terms-and-disclaimer", label: "Terms & Disclaimer" },
  { slug: "security-policy", key: "SecurityPolicy", path: "/legal/security-policy", label: "Security Policy" },
  { slug: "grievance-redressal", key: "GrievanceRedressal", path: "/legal/grievance-redressal", label: "Grievance Redressal" },
  { slug: "data-request", key: "DataRequest", path: "/legal/data-request", label: "Data Rights Request" },
  { slug: "accessibility", key: "AccessibilityStatement", path: "/legal/accessibility", label: "Accessibility" },
];

export const LEGAL_ROUTES = LEGAL_DOCS.map((d) => d.path);

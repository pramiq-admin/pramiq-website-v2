export const dynamic = "force-static";

const CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "facebookexternalhit",
  "LinkedInBot",
  "WhatsApp",
  "Twitterbot",
  "Amazonbot",
  "CCBot",
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: CRAWLERS,
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: "https://www.pramiq.in/sitemap.xml",
  };
}

import "./globals.css";
import { AppShell } from "@/components/site/AppShell";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export const metadata = {
  metadataBase: new URL("https://www.pramiq.in"),
  title: "PramIQ Technologies",
  description:
    "PramIQ builds AI-enabled inspection products and decision support systems for critical physical infrastructure.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/consent/consent.css" />
        <script src="/assets/consent/consent.js" defer />
      </head>
      <body>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <AppShell>
          <main className="min-h-screen bg-white">{children}</main>
          <Footer />
        </AppShell>
      </body>
    </html>
  );
}

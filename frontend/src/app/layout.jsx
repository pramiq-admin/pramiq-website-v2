import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/site/AppShell";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <AppShell>
          <main className="min-h-screen bg-white">{children}</main>
          <Footer />
        </AppShell>
        <Script src="/assets/consent/consent.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

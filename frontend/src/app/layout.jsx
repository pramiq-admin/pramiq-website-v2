import "./globals.css";
import { AppShell } from "@/components/site/AppShell";
import { Footer } from "@/components/site/Footer";

export const metadata = {
  title: "PramIQ - Intelligence Quantified",
  description:
    "A deep-tech startup building AI-enabled products, predictive spatial analytics and decision support systems that turn complex physical data into executive action.",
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
        <AppShell>
          <main className="min-h-screen bg-white">{children}</main>
          <Footer />
        </AppShell>
      </body>
    </html>
  );
}

"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

export const ConsentAnalytics = () => {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    if (!document.querySelector('link[data-pramiq-consent-css="true"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/assets/consent/consent.css";
      link.setAttribute("data-pramiq-consent-css", "true");
      document.head.appendChild(link);
    }

    if (!GA_ID) return undefined;

    const sync = () => {
      const granted = Boolean(window.PramIQConsent?.has?.("analytics"));
      setAnalyticsAllowed(granted);
    };

    sync();
    const onChanged = (e) => {
      setAnalyticsAllowed(Boolean(e?.detail?.analytics));
    };
    document.addEventListener("pramiq:consent-changed", onChanged);
    const timer = setInterval(() => {
      if (window.PramIQConsent) {
        sync();
        clearInterval(timer);
      }
    }, 250);

    return () => {
      document.removeEventListener("pramiq:consent-changed", onChanged);
      clearInterval(timer);
    };
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <span hidden data-consent="analytics" />
      {analyticsAllowed && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="pramiq-ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}
    </>
  );
};

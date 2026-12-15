"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import seo from "@/data/seo.json";

const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val);

export const RouteMeta = () => {
  const pathname = usePathname();
  useEffect(() => {
    const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : "/";
    const r = seo.routes.find((x) => x.path === clean) || seo.routes[0];
    const url = seo.site + (clean === "/" ? "/" : clean);
    const img = seo.site + r.og;
    document.title = r.title;
    set('meta[name="description"]', "content", r.description);
    set('meta[name="robots"]', "content", r.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1");
    set('link[rel="canonical"]', "href", url);
    [["og:title", r.title], ["og:description", r.description], ["og:url", url], ["og:image", img], ["og:image:alt", r.heading]].forEach(([k, v]) => set(`meta[property="${k}"]`, "content", v));
    [["twitter:title", r.title], ["twitter:description", r.description], ["twitter:image", img]].forEach(([k, v]) => set(`meta[name="${k}"]`, "content", v));
  }, [pathname]);
  return null;
};

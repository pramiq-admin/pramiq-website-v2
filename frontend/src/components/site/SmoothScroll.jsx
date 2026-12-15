"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export const SmoothScroll = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let lenis = null;
    let rafId = 0;
    let idleId = 0;
    let disposed = false;

    const start = () => {
      if (disposed) return;
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -100 } });
      window.__lenis = lenis;
      const raf = (t) => {
        lenis.raf(t);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 600 });
    } else {
      idleId = window.setTimeout(start, 200);
    }

    return () => {
      disposed = true;
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.__lenis = null;
    };
  }, []);

  const prev = useRef(pathname);
  useEffect(() => {
    const lenis = window.__lenis;
    const hash = window.location.hash;
    const el = hash ? document.querySelector(hash) : null;
    const withinTeam = prev.current.startsWith("/about/team") && pathname.startsWith("/about/team");
    prev.current = pathname;
    if (el && lenis) { setTimeout(() => lenis.scrollTo(el, { offset: -90 }), 120); return; }
    if (withinTeam) return;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

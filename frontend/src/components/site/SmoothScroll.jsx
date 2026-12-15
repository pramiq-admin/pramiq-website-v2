"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export const SmoothScroll = () => {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -100 } });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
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

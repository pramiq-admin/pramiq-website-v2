"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { BriefButton } from "./Pill";
import { FRAMEWORKS, SECTORS } from "@/data/content";

const MENU = [
  { label: "Products", to: "/products/inspectioniq", items: [{ label: "InspectionIQ", sub: "AI-enabled multi-sensor inspection platform", to: "/products/inspectioniq" }] },
  { label: "Frameworks & Consulting", to: "/frameworks", items: [{ label: "Overview", sub: "AI decision support & consulting", to: "/frameworks" }, ...FRAMEWORKS.filter((f) => !f.product).map((f) => ({ label: f.name, sub: f.short, to: `/frameworks/${f.slug}` })), { label: "Core AI & Geospatial Architecture", sub: "For CTOs & evaluation committees", to: "/frameworks#architecture" }] },
  { label: "Sectors", to: "/sectors", items: SECTORS.map((s) => ({ label: s.name, sub: s.frameworks.join(" + "), to: `/sectors/${s.slug}` })) },
  { label: "Founder Pedigree", to: "/pedigree" },
  { label: "About", to: "/about", items: [{ label: "Company & Vision", sub: "AI products + decision support DNA", to: "/about" }, { label: "Leadership & Team", sub: "The people behind PramIQ", to: "/about/team" }] },
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const Dropdown = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
  >
    <div className={`grid gap-1 rounded-[22px] bg-white p-3 shadow-[0_30px_80px_-20px_rgba(29,29,31,0.25)] ring-1 ring-black/5 ${item.items.length > 4 ? "w-[520px] grid-cols-2" : "w-[300px]"}`}>
      {item.items.map((s) => (
        <Link key={s.label} href={s.to} data-testid={`nav-dd-${slug(s.label)}`} className="group rounded-2xl px-4 py-3 transition-colors duration-200 hover:bg-[#F5F5F7]">
          <span className="block text-[15px] font-medium text-[#1D1D1F] group-hover:text-[#1C3FA0]">{s.label}</span>
          <span className="block text-[13px] text-[#6E6E73]">{s.sub}</span>
        </Link>
      ))}
    </div>
  </motion.div>
);

const DesktopLinks = () => {
  const [hover, setHover] = useState(null);
  const pathname = usePathname();
  return (
    <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
      {MENU.map((m) => {
        const isActive = m.to === "/about" ? pathname === "/about" : pathname === m.to || pathname.startsWith(`${m.to}/`);
        return (
          <div key={m.label} className="relative" onMouseEnter={() => setHover(m.label)}>
            <Link href={m.to} data-testid={`nav-${slug(m.label)}`}
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] transition-colors duration-200 xl:px-4 ${isActive ? "text-[#1C3FA0]" : "text-[#1D1D1F] hover:text-[#1C3FA0]"}`}>
              {m.label}
              {m.items && <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${hover === m.label ? "rotate-180" : ""}`} />}
            </Link>
            <AnimatePresence>{m.items && hover === m.label && <Dropdown item={m} />}</AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
};

const MobileMenu = ({ onClose }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} data-lenis-prevent
    className="fixed inset-0 top-[76px] z-40 overflow-y-auto bg-white px-6 pb-12 pt-6 lg:hidden" data-testid="mobile-menu">
    {MENU.map((m, i) => (
      <motion.div key={m.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }} className="border-b border-black/5 py-4">
        <Link href={m.to} onClick={onClose} data-testid={`mobile-nav-${slug(m.label)}`} className="block text-[26px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">{m.label}</Link>
        {m.items && (
          <div className="mt-2 grid grid-cols-1 gap-1">
            {m.items.map((s) => (
              <Link key={s.label} href={s.to} onClick={onClose} className="py-1.5 text-[15px] text-[#424245]">{s.label}</Link>
            ))}
          </div>
        )}
      </motion.div>
    ))}
    <BriefButton label="Start a Conversation" testId="mobile-nav-cta" cta="mobile-nav" className="mt-8 w-full" />
  </motion.div>
);

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled || open ? "bg-white/80 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl" : "bg-white/0"}`} data-testid="site-header">
      <div className="wrap flex h-[76px] items-center justify-between lg:h-[90px]">
        <Link href="/" data-testid="nav-logo" aria-label="PramIQ home" className="shrink-0"><Logo /></Link>
        <DesktopLinks />
        <div className="flex items-center gap-2">
          <BriefButton label="Contact Sales" testId="nav-cta-request-brief" cta="navbar" className="hidden !px-5 !py-2.5 !text-[14px] lg:inline-flex" />
          <button type="button" aria-label="Menu" data-testid="mobile-menu-toggle" onClick={() => setOpen((o) => !o)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F7] lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
    <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
};

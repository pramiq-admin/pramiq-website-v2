import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { FooterDpiit } from "./Trust";
import { CONTACT, FRAMEWORKS, SECTORS, fwPath } from "@/data/content";
import { LEGAL_DOCS } from "./legalRoutes";
import legal from "@/data/legal.json";

const Col = ({ title, links }) => (
  <div>
    <p className="mb-5 text-[13px] font-semibold text-[#1D1D1F]">{title}</p>
    <ul className="space-y-3">
      {links.map((l) => (
        <li key={l.label}>
          {l.href ? (
            <a href={l.href} className="text-[14px] text-[#6E6E73] transition-colors hover:text-[#1C3FA0]">{l.label}</a>
          ) : (
            <Link to={l.to} data-testid={`footer-link-${l.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="text-[14px] text-[#6E6E73] transition-colors hover:text-[#1C3FA0]">{l.label}</Link>
          )}
        </li>
      ))}
    </ul>
  </div>
);

export const Footer = () => (
  <footer className="bg-[#F5F5F7]" data-testid="site-footer">
    <div className="wrap pb-10 pt-20 lg:pt-28">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-[280px] text-[14px] leading-relaxed text-[#6E6E73]">{CONTACT.office}</p>
          <div className="mt-5 space-y-1.5 text-[14px]">
            <a href={`mailto:${CONTACT.email}`} data-testid="footer-email" className="block text-[#1D1D1F] hover:text-[#1C3FA0]">{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phoneHref}`} data-testid="footer-phone" className="block text-[#1D1D1F] hover:text-[#1C3FA0]">{CONTACT.phone}</a>
          </div>
          <FooterDpiit />
        </div>
        <Col title="Products & Frameworks" links={[...FRAMEWORKS.map((f) => ({ label: f.name, to: fwPath(f) })), { label: "Core Architecture", to: "/frameworks#architecture" }]} />
        <Col title="Sectors" links={SECTORS.map((s) => ({ label: s.name, to: `/sectors/${s.slug}` }))} />
        <Col title="Company" links={[{ label: "Company & Vision", to: "/about" }, { label: "Leadership & Team", to: "/about/team" }, { label: "Founder Pedigree", to: "/pedigree" }, { label: "Partners & JVs", to: "/partners" }, { label: "Contact Us", to: "/contact" }]} />
        <Col title="Resources" links={[{ label: "Insights / News", to: "/insights" }, { label: "Careers", to: "/careers" }, { label: "Privacy Notice", to: "/legal/privacy-notice" }]} />
      </div>
      <nav aria-label="Legal" className="mt-16 flex flex-wrap gap-x-6 gap-y-2" data-testid="footer-legal-nav">
        {LEGAL_DOCS.map((d) => (
          <Link key={d.slug} to={d.path} data-testid={`footer-legal-${d.slug}`} className="text-[13px] text-[#424245] transition-colors hover:text-[#1C3FA0]">{d.label}</Link>
        ))}
      </nav>
      <div className="mt-8 flex flex-col gap-3 border-t border-black/[0.06] pt-8 text-[13px] text-[#6E6E73] sm:flex-row sm:items-center sm:justify-between">
        <p data-testid="footer-legal">© 2026 PramIQ Technologies Private Limited. All rights reserved. <span className="whitespace-nowrap">CIN: {legal.company.cin}</span></p>
        <div className="flex items-center gap-6">
          <button type="button" data-open-prefs data-testid="footer-cookie-settings" className="text-[13px] text-[#6E6E73] transition-colors hover:text-[#1C3FA0]">Cookie Settings</button>
          <p className="font-medium text-[#1D1D1F]">Intelligence, Quantified.</p>
        </div>
      </div>
    </div>
  </footer>
);

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowRight, Linkedin, X } from "lucide-react";
import { TEAM } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { ClosingCTA, PageHero } from "@/components/site/Sections";

const Card = ({ m, onOpen, i }) => (
  <Reveal delay={i * 0.08}>
    <button type="button" onClick={onOpen} data-testid={`team-card-${m.slug}`} className="group block w-full rounded-[20px] bg-[#F5F5F7] p-3 text-left transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#E8E8ED]">
        <Image src={m.image} alt={`${m.name}, ${m.role} at PramIQ Technologies`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[50%_20%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
      </div>
      <div className="px-3 pb-4 pt-6">
        <span className="inline-block rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#1C3FA0]">{m.tag}</span>
        <h2 className="h3 mt-4">{m.name}</h2>
        <p className="mt-1 text-[15px] text-[#6E6E73]">{m.role}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1C3FA0]">View Profile <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
      </div>
    </button>
  </Reveal>
);

const List = ({ title, items = [], testId }) => items.length > 0 && (
  <div className="mt-10" data-testid={testId}>
    <h3 className="overline-tag">{title}</h3>
    <ul className="mt-4">{items.map((x) => <li key={x} className="border-b border-black/[0.08] py-3 text-[16px] text-[#1D1D1F]">{x}</li>)}</ul>
  </div>
);

const Chips = ({ title, items = [] }) => items.length > 0 && (
  <div className="mt-10" data-testid="team-drawer-expertise">
    <h3 className="overline-tag">{title}</h3>
    <div className="mt-4 flex flex-wrap gap-2">{items.map((x) => <span key={x} className="rounded-full bg-[#F5F5F7] px-3.5 py-2 text-[14px] text-[#1D1D1F]">{x}</span>)}</div>
  </div>
);

const LinkedInLink = ({ url }) => (
  <a href={url || "#"} target="_blank" rel="noreferrer" hidden={!url} aria-hidden={!url} className={`pill-btn mt-10 ${url ? "" : "!hidden"}`} data-testid="team-drawer-linkedin">
    <Linkedin className="h-4 w-4" /> LinkedIn
  </a>
);

const Profile = ({ m, onClose }) => {
  useEffect(() => {
    const lenis = window.__lenis;
    if (!m) {
      lenis?.start();
      return undefined;
    }
    lenis?.stop();
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
    };
  }, [m, onClose]);

  if (!m) return null;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-drawer-title"
        data-lenis-prevent
        data-testid="team-drawer"
        className="fixed inset-y-0 right-0 z-50 h-full w-full overflow-y-auto border-0 bg-white p-0 shadow-lg sm:max-w-[560px]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
        <div className="px-6 pb-14 pt-16 sm:px-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-[#F5F5F7]">
            <Image src={m.image} alt={`${m.name}, ${m.role} at PramIQ Technologies`} fill sizes="(max-width: 640px) 100vw, 520px" className="object-cover object-[50%_25%]" />
          </div>
          <p className="overline-tag mt-8">{m.tag}</p>
          <h2 id="team-drawer-title" className="h2 mt-3 !text-[32px]">{m.name}</h2>
          <p className="mt-1 !text-[16px] text-[#6E6E73]">{m.role}</p>
          {m.headline && <p className="mt-6 text-[19px] font-medium leading-[1.45] tracking-[-0.01em] text-[#1D1D1F]" data-testid="team-drawer-headline">{m.headline}</p>}
          {m.credentials?.length > 0 && (
            <div className="mt-6 grid grid-cols-1 gap-2" data-testid="team-drawer-credentials">
              {m.credentials.map((c) => <p key={c} className="rounded-2xl bg-[#F5F5F7] px-4 py-3 text-[14px] font-medium text-[#1C3FA0]">{c}</p>)}
            </div>
          )}
          <h3 className="overline-tag mt-10">About</h3>
          <div className="mt-4 space-y-4" data-testid="team-drawer-bio">{m.bio.map((p) => <p key={p} className="body !text-[17px]">{p}</p>)}</div>
          <List title="Career highlights" items={m.milestones} testId="team-drawer-highlights" />
          <Chips title="Technical domain expertise" items={m.expertise} />
          <List title="Education" items={m.education} testId="team-drawer-education" />
          <List title="Certifications" items={m.certifications} testId="team-drawer-certifications" />
          <LinkedInLink url={m.linkedin} />
        </div>
      </aside>
    </>
  );
};

export const TeamView = ({ member = null }) => {
  const router = useRouter();
  const active = TEAM.find((t) => t.slug === member) || null;
  const setActive = (m) => (m ? router.push(`/about/team/${m.slug}`, { scroll: false }) : router.replace("/about/team", { scroll: false }));

  return (
    <div data-testid="team-page">
      <PageHero testId="team-hero" overline="About · Leadership & Team" title="The minds behind PramIQ."
        body="An agile, founder-led team of engineers, architects and domain experts building AI-enabled products and decision support systems — led by a founder with 20+ years of national-scale delivery experience." />
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, i) => <Card key={m.slug} m={m} i={i} onOpen={() => setActive(m)} />)}
        </div>
      </section>
      <Profile m={active} onClose={() => setActive(null)} />
      <ClosingCTA testId="team-closing-cta" />
    </div>
  );
};

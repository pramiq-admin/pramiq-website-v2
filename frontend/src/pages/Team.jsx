import { useState } from "react";
import { ArrowRight, Linkedin } from "lucide-react";
import { TEAM } from "@/data/content";
import { Reveal } from "@/components/site/Motion";
import { ClosingCTA, PageHero } from "@/components/site/Sections";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

const Card = ({ m, onOpen, i }) => (
  <Reveal delay={i * 0.08}>
    <button type="button" onClick={onOpen} data-testid={`team-card-${m.slug}`} className="group block w-full rounded-[20px] bg-[#F5F5F7] p-3 text-left transition-transform duration-500 hover:-translate-y-1">
      <div className="aspect-[4/5] overflow-hidden rounded-[14px] bg-[#E8E8ED]">
        <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover object-[50%_20%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
      </div>
      <div className="px-3 pb-4 pt-6">
        <span className="inline-block rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#1C3FA0]">{m.tag}</span>
        <h3 className="h3 mt-4">{m.name}</h3>
        <p className="mt-1 text-[15px] text-[#6E6E73]">{m.role}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1C3FA0]">View Profile <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
      </div>
    </button>
  </Reveal>
);

const List = ({ title, items }) => items.length > 0 && (
  <div className="mt-10">
    <p className="overline-tag">{title}</p>
    <ul className="mt-4">{items.map((x) => <li key={x} className="border-b border-black/[0.08] py-3 text-[16px] text-[#1D1D1F]">{x}</li>)}</ul>
  </div>
);

const Profile = ({ m, onClose }) => (
  <Sheet open={!!m} onOpenChange={(o) => !o && onClose()}>
    <SheetContent side="right" data-lenis-prevent data-testid="team-drawer" className="w-full overflow-y-auto border-0 bg-white p-0 sm:max-w-[560px]">
      {m && (
        <div className="px-6 pb-14 pt-16 sm:px-10">
          <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-[#F5F5F7]"><img src={m.image} alt={m.name} className="h-full w-full object-cover object-[50%_25%]" /></div>
          <p className="overline-tag mt-8">{m.tag}</p>
          <SheetTitle className="h2 mt-3 !text-[32px]">{m.name}</SheetTitle>
          <SheetDescription className="mt-1 !text-[16px] text-[#6E6E73]">{m.role}</SheetDescription>
          <div className="mt-8 space-y-4">{m.bio.map((p) => <p key={p} className="body !text-[17px]">{p}</p>)}</div>
          <List title="Career milestones" items={m.milestones} />
          <List title="Technical domain expertise" items={m.expertise} />
          {m.linkedin && <a href={m.linkedin} target="_blank" rel="noreferrer" className="pill-btn mt-10" data-testid="team-drawer-linkedin"><Linkedin className="h-4 w-4" /> LinkedIn</a>}
        </div>
      )}
    </SheetContent>
  </Sheet>
);

export default function Team() {
  const [active, setActive] = useState(null);
  return (
    <div data-testid="team-page">
      <PageHero testId="team-hero" overline="About · Leadership & Team" title="The minds behind PramIQ."
        body="A multidisciplinary team of engineers, architects, and domain experts — with 20+ years of leadership architecting national-scale digital governance and AI-geospatial systems for NHAI, NMCG, IOCL, NTPC and Meghalaya." />
      <section className="bg-white pb-[88px] lg:pb-[140px]">
        <div className="wrap grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, i) => <Card key={m.slug} m={m} i={i} onOpen={() => setActive(m)} />)}
        </div>
      </section>
      <Profile m={active} onClose={() => setActive(null)} />
      <ClosingCTA testId="team-closing-cta" />
    </div>
  );
}

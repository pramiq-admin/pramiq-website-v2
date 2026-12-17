import { Reveal, Overline } from "./Motion";
import { BriefButton } from "./Pill";

export const SectionHead = ({ overline, title, body, className = "", center }) => (
  <div className={`${center ? "mx-auto text-center" : ""} max-w-[760px] ${className}`}>
    {overline && <Reveal><Overline>{overline}</Overline></Reveal>}
    <Reveal delay={0.05}><h2 className="h2 mt-4">{title}</h2></Reveal>
    {body && <Reveal delay={0.1}><p className={`body mt-5 max-w-[65ch] ${center ? "mx-auto" : ""}`}>{body}</p></Reveal>}
  </div>
);

export const ClosingCTA = ({ title = "Let's build something intelligent together.", subtitle, label = "Start a Conversation", inquiryType = "General Inquiry", testId = "closing-cta" }) => (
  <section className="section bg-white" data-testid="closing-cta-section">
    <div className="wrap text-center">
      <Reveal><h2 className="mx-auto max-w-[900px] text-[36px] font-bold leading-[1.06] tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[72px]">{title}</h2></Reveal>
      {subtitle && <Reveal delay={0.05}><p className="body mx-auto mt-5 max-w-[640px]">{subtitle}</p></Reveal>}
      <Reveal delay={0.1} className="mt-10 flex justify-center"><BriefButton label={label} inquiryType={inquiryType} testId={testId} /></Reveal>
    </div>
  </section>
);

export const PageHero = ({ overline, title, body, children, testId }) => (
  <section className="bg-white pb-16 pt-36 lg:pb-24 lg:pt-48" data-testid={testId}>
    <div className="wrap">
      <Reveal immediate><Overline>{overline}</Overline></Reveal>
      <Reveal immediate><h1 className="h1 mt-5 max-w-[980px]">{title}</h1></Reveal>
      {body && <Reveal immediate><p className="body mt-6 max-w-[640px]">{body}</p></Reveal>}
      {children && <Reveal immediate className="mt-10">{children}</Reveal>}
    </div>
  </section>
);

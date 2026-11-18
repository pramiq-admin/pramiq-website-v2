import { Link } from "react-router-dom";
import { LEGAL_ROUTES } from "./legalRoutes";
import { DataRequestForm } from "./DataRequestForm";

const key = (n, i) => `${typeof n === "string" ? "s" : n.t}-${i}`;

const Nodes = ({ nodes }) => (nodes || []).map((n, i) => <Node key={key(n, i)} n={n} />);

const LegalTable = ({ n }) => (
  <div className="my-8 overflow-x-auto rounded-[20px] bg-[#F5F5F7]" data-lenis-prevent>
    <table className="w-full min-w-[560px] text-left text-[15px]">
      <caption className="sr-only">{n.caption}</caption>
      <thead>
        <tr>{n.headers.map((h) => <th key={h} className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">{h}</th>)}</tr>
      </thead>
      <tbody>
        {n.rows.map((r, i) => (
          <tr key={i} className="border-t border-black/[0.06] align-top">
            {r.map((c, j) => <td key={j} className="px-5 py-4 leading-relaxed text-[#424245]"><Nodes nodes={Array.isArray(c) ? c : [c]} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Node = ({ n }) => {
  if (typeof n === "string") return n;
  const kids = <Nodes nodes={n.c} />;
  switch (n.t) {
    case "Heading": return <h2 id={n.id} className="scroll-mt-28 pt-14 text-[24px] font-semibold tracking-[-0.02em] text-[#1D1D1F] first:pt-0 sm:text-[28px]">{kids}</h2>;
    case "p": return <p className="mt-5 text-[16px] leading-[1.7] text-[#424245] sm:text-[17px]">{kids}</p>;
    case "ul": return <ul className="mt-5 list-disc space-y-2.5 pl-5 text-[16px] leading-[1.7] text-[#424245] marker:text-[#1C3FA0] sm:text-[17px]">{kids}</ul>;
    case "ol": return <ol className="mt-5 list-decimal space-y-2.5 pl-5 text-[16px] leading-[1.7] text-[#424245] marker:text-[#1C3FA0] sm:text-[17px]">{kids}</ol>;
    case "li": return <li className="pl-1">{kids}</li>;
    case "strong": return <strong className="font-semibold text-[#1D1D1F]">{kids}</strong>;
    case "code": return <code className="rounded-md bg-[#F5F5F7] px-1.5 py-0.5 text-[14px] text-[#1D1D1F]">{kids}</code>;
    case "br": return <br />;
    case "div": return <div className="mt-6 rounded-[20px] bg-[#F5F5F7] px-6 py-2 [&>p]:mt-3 [&>p:last-child]:mb-3">{kids}</div>;
    case "Fragment": return <>{kids}</>;
    case "a": return <a href={n.href} className="text-[#1C3FA0] underline decoration-[#1C3FA0]/30 underline-offset-4 hover:decoration-[#1C3FA0]">{kids}</a>;
    case "Link":
      return LEGAL_ROUTES.includes(n.to)
        ? <Link to={n.to} className="text-[#1C3FA0] underline decoration-[#1C3FA0]/30 underline-offset-4 hover:decoration-[#1C3FA0]">{kids}</Link>
        : <span className="font-medium text-[#1D1D1F]">{kids}</span>;
    case "button": return <button type="button" data-open-prefs data-testid="legal-cookie-settings" className="font-medium text-[#1C3FA0] underline decoration-[#1C3FA0]/30 underline-offset-4">{kids}</button>;
    case "Table": return <LegalTable n={n} />;
    case "form": return <DataRequestForm />;
    case "Placeholder": return <span className="mx-1 inline-flex rounded-md bg-amber-100 px-2 py-0.5 align-baseline text-[12px] font-medium text-amber-900">{n.text}</span>;
    case "ChangeLog":
      return (
        <section className="mt-16 border-t border-black/[0.08] pt-10">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">Change log</h2>
          <p className="mt-3 text-[15px] text-[#6E6E73]">Previous versions are available on request by writing to <a href="mailto:admin@pramiq.in" className="text-[#1C3FA0] underline underline-offset-4">admin@pramiq.in</a>.</p>
          <LegalTable n={{ caption: "Document version change log", headers: ["Date", "Version", "Summary of change"], rows: n.entries.map((e) => [e.date, e.version, e.summary]) }} />
        </section>
      );
    default: return kids;
  }
};

export const LegalBody = ({ nodes }) => <Nodes nodes={nodes} />;

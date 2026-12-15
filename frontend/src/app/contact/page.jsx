import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/data/content";
import { Reveal, Overline } from "@/components/site/Motion";
import { BriefForm } from "@/components/site/BriefForm";
import { ContactFormClient } from "@/components/pages/ContactFormClient";
import { getRouteMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbSchema, contactPageSchema } from "@/lib/schema";

export const metadata = getRouteMetadata("/contact");

export default function ContactPage() {
  const rows = [
    { i: Mail, k: "Email", v: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { i: Phone, k: "Phone", v: CONTACT.phone, href: `tel:${CONTACT.phoneHref}` },
    { i: MapPin, k: "Office", v: CONTACT.office },
  ];

  return (
    <section className="bg-white pb-[88px] pt-36 lg:pb-[140px] lg:pt-44" data-testid="contact-page">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact Sales", path: "/contact" }])} />
      <JsonLd data={contactPageSchema()} />
      <div className="wrap grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><Overline>Contact Sales</Overline></Reveal>
          <Reveal delay={0.05}><h1 className="h1 mt-5">Connect with Our Sales Team.</h1></Reveal>
          <Reveal delay={0.1}><p className="body mt-6">Have a question about InspectionIQ, custom AI solutions, or partnerships? Share your details below and our sales team will connect with you within 24 business hours.</p></Reveal>
          <div className="mt-12 space-y-6">
            {rows.map(({ i: Icon, k, v, href }) => (
              <Reveal key={k} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7]"><Icon className="h-4 w-4 text-[#1C3FA0]" /></span>
                <div><p className="caption">{k}</p>{href ? <a href={href} className="text-[16px] text-[#1D1D1F] hover:text-[#1C3FA0]" data-testid={`contact-${k.toLowerCase()}`}>{v}</a> : <p className="text-[16px] text-[#1D1D1F]">{v}</p>}</div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-[28px] bg-white p-6 shadow-[0_40px_120px_-50px_rgba(29,29,31,0.3),0_0_0_1px_rgba(29,29,31,0.05)] sm:p-10">
            <Suspense fallback={<BriefForm initialType="General Inquiry" cta="contact-page" idPrefix="contact" />}>
              <ContactFormClient />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

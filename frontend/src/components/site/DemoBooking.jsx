import { INQUIRY_TYPES } from "@/data/content";
import { Reveal, Overline } from "./Motion";
import { BriefForm } from "./BriefForm";

const GROUPS = [
  { key: "sensors", label: "Sensor & data types", required: true, options: ["LiDAR", "Aerial imagery", "Drone RGB", "Radiometric thermal", "3D photogrammetry / reality models"] },
  { key: "sectors", label: "Asset sectors", options: ["Power transmission", "Solar & wind farms", "Bridges & highways", "Telecom towers", "Industrial plants", "Ash dykes"] },
];

const STEPS = ["Pick the sensors and assets you work with.", "We prepare a demo on matching sample data.", "Our team responds within 24 business hours to schedule a walkthrough."];

export const DemoBooking = () => (
  <section id="demo" className="section scroll-mt-20 bg-[#F5F5F7]" data-testid="inspectioniq-demo-section">
    <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Reveal><Overline>Book an InspectionIQ Demo</Overline></Reveal>
        <Reveal delay={0.05}><h2 className="h2 mt-4">See InspectionIQ on data like yours.</h2></Reveal>
        <ol className="mt-10">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s} delay={0.1 + i * 0.05} className="flex items-baseline gap-5 border-b border-black/[0.08] py-5 text-[17px] text-[#1D1D1F] first:pt-0">
              <span className="text-[13px] font-semibold text-[#1C3FA0]">0{i + 1}</span>{s}
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal delay={0.1} className="lg:col-span-7">
        <div className="rounded-[24px] bg-white p-6 sm:p-10" data-testid="inspectioniq-demo-card">
          <BriefForm idPrefix="demo" cta="inspectioniq-demo" initialType={INQUIRY_TYPES[0]} groups={GROUPS} hideType submitLabel="Request Demo" successTitle="Demo Request Received" />
        </div>
      </Reveal>
    </div>
  </section>
);

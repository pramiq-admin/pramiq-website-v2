"use client";

import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useBrief } from "@/context/BriefContext";
import { BriefForm } from "./BriefForm";
import { CONTACT } from "@/data/content";

export const BriefDrawer = () => {
  const { isOpen, close, inquiryType, cta } = useBrief();
  const [key, setKey] = useState(0);

  useEffect(() => {
    const lenis = window.__lenis;
    if (isOpen) { setKey((k) => k + 1); lenis?.stop(); } else lenis?.start();
  }, [isOpen]);

  return (
    <Sheet open={isOpen} onOpenChange={(o) => !o && close()}>
      <SheetContent side="right" data-lenis-prevent data-testid="brief-drawer"
        className="w-full overflow-y-auto border-0 bg-white p-0 sm:max-w-[620px] [&>button]:right-6 [&>button]:top-6 [&>button]:flex [&>button]:h-10 [&>button]:w-10 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:bg-[#F5F5F7]">
        <div className="px-6 pb-12 pt-16 sm:px-12">
          <p className="overline-tag">Sales & Partnerships</p>
          <SheetTitle className="mt-4 text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#1D1D1F] sm:text-[40px] sm:leading-[1.12]">Connect with Our Sales Team</SheetTitle>
          <SheetDescription className="mt-4 text-[16px] leading-[1.6] text-[#424245]">
            Have a question about InspectionIQ, custom AI solutions, or partnerships? Share your details below and our sales team will connect with you within 24 business hours. Prefer email? Write to{" "}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-[#1C3FA0] hover:underline">
              {CONTACT.email}
            </a>
            .
          </SheetDescription>
          <div className="mt-10"><BriefForm key={key} initialType={inquiryType} cta={cta} idPrefix="brief" /></div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

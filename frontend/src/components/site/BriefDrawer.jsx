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
          <p className="overline-tag">Technical Brief</p>
          <SheetTitle className="h2 mt-4 !text-[32px] sm:!text-[40px]">Request a Technical Brief</SheetTitle>
          <SheetDescription className="body mt-4 !text-[16px]">
            Share your program context and our architecture team will prepare a tailored brief. Prefer email? Write to {CONTACT.email}.
          </SheetDescription>
          <div className="mt-10"><BriefForm key={key} initialType={inquiryType} cta={cta} idPrefix="brief" /></div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

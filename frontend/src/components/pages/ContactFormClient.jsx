"use client";

import { useSearchParams } from "next/navigation";
import { INQUIRY_TYPES } from "@/data/content";
import { BriefForm } from "@/components/site/BriefForm";

export const ContactFormClient = () => {
  const params = useSearchParams();
  const t = params.get("type");
  const initial = INQUIRY_TYPES.includes(t) ? t : "General Inquiry";
  return <BriefForm initialType={initial} cta="contact-page" idPrefix="contact" />;
};

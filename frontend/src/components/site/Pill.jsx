"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBrief } from "@/context/BriefContext";

export const BriefButton = ({
  label = "Start a Conversation",
  inquiryType = "General Inquiry",
  cta,
  testId,
  variant = "solid",
  className = "",
}) => {
  const { open } = useBrief();

  if (variant === "link") {
    return (
      <button
        type="button"
        data-testid={testId}
        onClick={() => open(inquiryType, cta || testId)}
        className={`text-link group ${className}`}
      >
        {label}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    );
  }

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={() => open(inquiryType, cta || testId)}
      className={`${variant === "solid" ? "pill-btn" : "pill-btn-ghost"} ${className}`}
    >
      {label}
    </button>
  );
};

export const TextLink = ({ to, children, testId, className = "" }) => (
  <Link href={to} data-testid={testId} className={`text-link group ${className}`}>
    {children}
    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </Link>
);

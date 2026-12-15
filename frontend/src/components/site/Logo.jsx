"use client";

import { useId } from "react";

export const Logo = ({ className = "h-[52px] w-auto shrink-0 sm:h-[56px] lg:h-[56px] xl:h-[64px]" }) => {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 360 124"
      width="360"
      height="124"
      role="img"
      aria-label="PramIQ — Intelligence, Quantified."
      className={className}
      data-testid="brand-logo"
    >
      <defs>
        <clipPath id={clipId}>
          {/* Keep the PramIQ wordmark + Q tail (y <= 99) and bottom-right blue square (x >= 338), replacing only the low-res raster subtitle */}
          <path d="M0 0 H360 V121 H338 V99 H0 Z" />
        </clipPath>
      </defs>
      <image href="/brand/pramiq-logo-live.webp" width="360" height="121" clipPath={`url(#${clipId})`} />
      <text
        x="332"
        y="116"
        textAnchor="end"
        fill="#2B2B2E"
        fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="13.5"
        fontWeight="600"
        letterSpacing="1.8"
      >
        INTELLIGENCE, QUANTIFIED
      </text>
    </svg>
  );
};

"use client";

import { useEffect, useRef, useState } from "react";

export const Reveal = ({
  children,
  delay = 0,
  y = 24,
  className = "",
  as = "div",
  immediate = false,
}) => {
  const Tag = as;
  const ref = useRef(null);
  const [shown, setShown] = useState(immediate);

  useEffect(() => {
    if (immediate) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  if (immediate) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </Tag>
  );
};

export const MaskLines = ({ lines, className = "", testId }) => (
  <h1 className={className} data-testid={testId}>
    {lines.map((line, i) => (
      <span key={i} className="block">
        {line}
      </span>
    ))}
  </h1>
);

export const Overline = ({ children, className = "" }) => (
  <p className={`overline-tag ${className}`}>{children}</p>
);

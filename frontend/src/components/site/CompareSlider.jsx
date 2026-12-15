"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import { OVERLAYS } from "./overlays";

export const CompareSlider = ({ framework, className = "" }) => {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);
  const Overlay = OVERLAYS[framework.slug];

  const update = useCallback((clientX) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const down = (e) => { dragging.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); update(e.clientX); };
  const move = (e) => { if (dragging.current) update(e.clientX); };
  const up = () => { dragging.current = false; };
  const key = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      className={`relative aspect-[16/10] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[20px] bg-[#1D1D1F] ${className}`}
      data-testid={`compare-slider-${framework.slug}`}>
      <img src={framework.image} alt={`${framework.name} raw field input`} draggable={false}
        className="absolute inset-0 h-full w-full object-cover grayscale-[0.85] contrast-[0.9] brightness-[0.92]" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <img src={framework.image} alt={`${framework.name} intelligence layer`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        <motion.svg key={framework.slug} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <Overlay />
        </motion.svg>
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md sm:left-4 sm:top-4">Raw Field Input</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#1C3FA0] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white sm:right-4 sm:top-4">PramIQ Intelligence Layer</span>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-[12px] text-white backdrop-blur-md sm:bottom-4 sm:left-4">{framework.rawLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.2)]" style={{ left: `${pos}%` }} />
      <button type="button" aria-label="Drag to compare raw input and PramIQ intelligence" onKeyDown={key} data-testid="compare-slider-handle"
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1C3FA0] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105"
        style={{ left: `${pos}%` }}>
        <ChevronsLeftRight className="h-5 w-5" />
      </button>
    </div>
  );
};

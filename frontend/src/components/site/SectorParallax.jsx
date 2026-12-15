"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export const SectorParallax = ({ image, alt }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} className="wrap">
      <div className="relative h-[52vh] min-h-[320px] overflow-hidden rounded-[28px] lg:h-[70vh]">
        <motion.div style={{ y, scale: 1.18 }} className="absolute inset-0">
          <Image src={image} alt={alt} fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="object-cover" />
        </motion.div>
      </div>
    </section>
  );
};

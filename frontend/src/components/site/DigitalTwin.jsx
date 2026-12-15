"use client";

import { useMemo } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const S = 30, OX = 380, OY = 190;
const C = 0.866;
const iso = (x, y, z = 0) => [(x - y) * C * S + OX, (x + y) * 0.5 * S - z * S + OY];
const pts = (arr) => arr.map((p) => iso(...p).map((n) => n.toFixed(1)).join(",")).join(" ");

const rand = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const Box = ({ x, y, w, d, h, top = "#FFFFFF", left = "#E4E4E9", right = "#D2D2D8" }) => (
  <g stroke="#3D3D3D" strokeWidth="0.6" strokeLinejoin="round">
    <polygon points={pts([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]])} fill={left} />
    <polygon points={pts([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]])} fill={right} />
    <polygon points={pts([[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]])} fill={top} />
  </g>
);

const Slab = () => (
  <g stroke="#3D3D3D" strokeWidth="0.8" strokeLinejoin="round">
    <polygon points={pts([[0, 12, 0], [12, 12, 0], [12, 12, -0.6], [0, 12, -0.6]])} fill="#E6E6EB" />
    <polygon points={pts([[12, 0, 0], [12, 12, 0], [12, 12, -0.6], [12, 0, -0.6]])} fill="#D4D4DA" />
    <polygon points={pts([[0, 0, 0], [12, 0, 0], [12, 12, 0], [0, 12, 0]])} fill="#FFFFFF" />
  </g>
);

const River = () => {
  const xs = Array.from({ length: 25 }, (_, i) => i * 0.5);
  const yc = (x) => 2.1 + 0.55 * Math.sin(x * 0.62);
  const top = xs.map((x) => [x, yc(x) - 0.85, 0]);
  const bot = xs.map((x) => [x, yc(x) + 0.85, 0]).reverse();
  const mid = xs.map((x) => iso(x, yc(x), 0).join(",")).join(" ");
  return (
    <g>
      <polygon points={pts([...top, ...bot])} fill="#1C3FA0" fillOpacity="0.1" stroke="#1C3FA0" strokeOpacity="0.5" strokeWidth="0.7" />
      <polyline points={mid} fill="none" stroke="#1C3FA0" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="4 8" className="dash-flow" />
    </g>
  );
};

const Road = () => (
  <g>
    <polygon points={pts([[0, 5.2, 0], [12, 5.2, 0], [12, 7.4, 0], [0, 7.4, 0]])} fill="#3D3D3D" />
    <line x1={iso(0, 6.3)[0]} y1={iso(0, 6.3)[1]} x2={iso(12, 6.3)[0]} y2={iso(12, 6.3)[1]} stroke="#fff" strokeWidth="1" strokeDasharray="7 7" />
    <polygon points={pts([[12, 5.2, 0], [12, 7.4, 0], [12, 7.4, -0.6], [12, 5.2, -0.6]])} fill="#2E2E30" stroke="#3D3D3D" strokeWidth="0.6" />
  </g>
);

const Vehicle = ({ y, dur, delay, fill }) => {
  const [x0, y0] = iso(-0.2, y, 0.05);
  const [x1, y1] = iso(11.2, y, 0.05);
  return (
    <motion.g initial={{ x: 0, y: 0, opacity: 0 }} animate={{ x: [0, x1 - x0], y: [0, y1 - y0], opacity: [0, 1, 1, 0] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "linear", times: [0, 1], opacity: { duration: dur, times: [0, 0.08, 0.9, 1], repeat: Infinity, delay } }}>
      <g transform={`translate(${x0 - iso(0, 0)[0]} ${y0 - iso(0, 0)[1] + 0})`}>
        <Box x={0} y={-0.25} w={0.8} d={0.45} h={0.32} top={fill} />
      </g>
    </motion.g>
  );
};

const Solar = () => {
  const panels = [];
  [8.5, 9.5, 10.5].forEach((y0, r) => {
    for (let i = 0; i < 9; i++) {
      const x0 = 0.6 + i * 1.25;
      const hot = r === 1 && i === 5;
      panels.push(
        <g key={`${r}-${i}`}>
          <polygon points={pts([[x0, y0, 0.55], [x0 + 1, y0, 0.55], [x0 + 1, y0 + 0.75, 0.15], [x0, y0 + 0.75, 0.15]])}
            fill={hot ? "#1C3FA0" : "#3D3D3D"} stroke="#FFFFFF" strokeWidth="0.5" />
          <line x1={iso(x0 + 0.5, y0, 0.55)[0]} y1={iso(x0 + 0.5, y0, 0.55)[1]} x2={iso(x0 + 0.5, y0 + 0.75, 0.15)[0]} y2={iso(x0 + 0.5, y0 + 0.75, 0.15)[1]} stroke="#fff" strokeOpacity="0.35" strokeWidth="0.5" />
        </g>
      );
    }
  });
  return <g>{panels}</g>;
};

const PointCloud = () => {
  const dots = useMemo(() => {
    const r = rand(7);
    return Array.from({ length: 150 }, () => {
      const [x, y] = iso(r() * 12, 5 + r() * 2.6, 0.08 + r() * 0.5);
      return { x, y, o: 0.25 + r() * 0.7, s: 0.6 + r() * 1.1 };
    });
  }, []);
  return <g fill="#1C3FA0">{dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} opacity={d.o} />)}</g>;
};

const Scanner = () => {
  const drone = iso(6, 6.3, 4.4);
  return (
    <g>
      <motion.polygon
        points={pts([[6, 6.3, 4.4], [4.2, 5.1, 0], [5.6, 7.5, 0]])}
        fill="#1C3FA0" fillOpacity="0.08" stroke="#1C3FA0" strokeOpacity="0.35" strokeWidth="0.6"
        animate={{ x: [-60, 60, -60], y: [-34, 34, -34] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: `${drone[0]}px ${drone[1]}px` }}
      />
      <circle cx={drone[0]} cy={drone[1]} r="5" fill="#fff" stroke="#1C3FA0" strokeWidth="1.4" />
      <path d={`M${drone[0] - 11} ${drone[1]}h22M${drone[0]} ${drone[1] - 7}v14`} stroke="#1C3FA0" strokeWidth="1.2" />
    </g>
  );
};

const Node = ({ at, label, value, dx = 0, flip }) => {
  const [x, y] = iso(...at);
  const ly = y - 70;
  const w = 128;
  const lx = flip ? x - w - 6 + dx : x + 6 + dx;
  return (
    <g>
      <circle cx={x} cy={y} r="3.2" fill="#1C3FA0" />
      <circle cx={x} cy={y} r="3" fill="none" stroke="#1C3FA0" strokeWidth="1">
        <animate attributeName="r" values="3;16" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <line x1={x} y1={y} x2={x} y2={ly + 14} stroke="#1C3FA0" strokeWidth="0.8" strokeDasharray="2 3" />
      <g transform={`translate(${lx} ${ly - 16})`}>
        <rect width={w} height="36" rx="10" fill="#fff" stroke="#1C3FA0" strokeOpacity="0.18" />
        <text x="11" y="15" fontSize="8" fontWeight="600" letterSpacing="0.8" fill="#6E6E73">{label}</text>
        <text x="11" y="28" fontSize="11" fontWeight="600" fill="#1D1D1F">{value}</text>
      </g>
    </g>
  );
};

const TwinLayer = () => {
  const z = -2.8;
  const grid = [];
  for (let i = 0; i <= 12; i += 2) {
    grid.push(<line key={`a${i}`} x1={iso(i, 0, z)[0]} y1={iso(i, 0, z)[1]} x2={iso(i, 12, z)[0]} y2={iso(i, 12, z)[1]} />);
    grid.push(<line key={`b${i}`} x1={iso(0, i, z)[0]} y1={iso(0, i, z)[1]} x2={iso(12, i, z)[0]} y2={iso(12, i, z)[1]} />);
  }
  return (
    <g stroke="#1C3FA0" strokeOpacity="0.28" strokeWidth="0.7" fill="none">
      <polygon points={pts([[0, 0, z], [12, 0, z], [12, 12, z], [0, 12, z]])} strokeDasharray="4 4" strokeOpacity="0.6" />
      {grid}
    </g>
  );
};

const Connectors = () => (
  <g stroke="#1C3FA0" strokeOpacity="0.35" strokeWidth="0.7" strokeDasharray="2 4">
    {[[12, 0], [12, 12], [0, 12]].map(([x, y]) => (
      <line key={`${x}${y}`} x1={iso(x, y, -0.6)[0]} y1={iso(x, y, -0.6)[1]} x2={iso(x, y, -2.8)[0]} y2={iso(x, y, -2.8)[1]} />
    ))}
  </g>
);

export const DigitalTwin = ({ scrollRef }) => {
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const lift = useTransform(p, [0, 1], [0, -70]);
  const drop = useTransform(p, [0, 1], [0, 60]);

  return (
    <svg viewBox="0 0 760 660" className="h-auto w-full overflow-visible" role="img" aria-label="Isometric digital twin of a highway corridor, solar array and river channel with LiDAR telemetry" data-testid="hero-digital-twin">
      <defs>
        <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1D1D1F" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#1D1D1F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={OX} cy={OY + 6.4 * S + 150} rx="330" ry="60" fill="url(#shadow)" />
      <motion.g style={{ y: drop }}><TwinLayer /><Connectors /></motion.g>
      <motion.g style={{ y: lift }}>
        <Slab />
        <River />
        <Road />
        <Box x={1} y={3.6} w={1.4} d={1} h={0.9} />
        <Box x={3.2} y={3.8} w={0.9} d={0.8} h={1.5} />
        <Box x={9.6} y={3.7} w={1.6} d={1} h={0.7} />
        <Box x={6.6} y={11.6} w={0.6} d={0.3} h={1.4} top="#F5F5F7" />
        <Solar />
        <Vehicle y={5.75} dur={11} delay={0} fill="#FFFFFF" />
        <Vehicle y={6.85} dur={14} delay={4} fill="#F5F5F7" />
        <PointCloud />
        <Scanner />
        <Node at={[2.6, 6.3, 0.2]} label="ROADIQ · PAVEMENT" value="14 distress polygons" flip />
        <Node at={[7.5, 9.85, 0.4]} label="INSPECTIONIQ · THERMAL" value="Hotspot ΔT +18.4°C" dx={10} />
        <Node at={[9.4, 2.2, 0]} label="ECOWATCH · RIVER" value="DO 6.2 mg/L" flip />
      </motion.g>
    </svg>
  );
};

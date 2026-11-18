const B = "#1C3FA0";
const W = "#FFFFFF";

const Tag = ({ x, y, children, color = B }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="-4" width={children.length * 1.5 + 3.6} height="5" rx="1.2" fill={color} />
    <text x="1.8" y="-0.55" fontSize="2.6" fontWeight="600" fill={W} letterSpacing="0.08">{children}</text>
  </g>
);

const BoxL = ({ x, y, w, h, label, color = B }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity="0.12" stroke={color} strokeWidth="0.7" rx="0.8" />
    <Tag x={x} y={y - 0.8} color={color}>{label}</Tag>
  </g>
);

const Hot = ({ x, y, r = 3, label }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill="#FF5A36" fillOpacity="0.18" />
    <circle cx={x} cy={y} r={r} fill="#FF5A36" fillOpacity="0.55" stroke={W} strokeWidth="0.5" />
    {label && <Tag x={x + r + 2} y={y + 1}>{label}</Tag>}
  </g>
);

const Grid = () => (
  <g stroke={W} strokeOpacity="0.18" strokeWidth="0.25">
    {Array.from({ length: 15 }, (_, i) => <line key={`v${i}`} x1={i * 11} y1="0" x2={i * 11} y2="100" />)}
    {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 11} x2="160" y2={i * 11} />)}
  </g>
);

export const OVERLAYS = {
  roadiq: () => (
    <g>
      <Grid />
      <polygon points="18,58 30,55 36,60 26,64" fill="#FF5A36" fillOpacity="0.35" stroke="#FF5A36" strokeWidth="0.6" />
      <Tag x={18} y={53}>ALLIGATOR CRACK · S3</Tag>
      <polyline points="70,66 78,63 84,66 92,62 100,65" fill="none" stroke="#FFB020" strokeWidth="1" />
      <Tag x={74} y={72} color="#B26B00">LONGITUDINAL CRACK</Tag>
      <circle cx="122" cy="58" r="3.2" fill="none" stroke="#FF5A36" strokeWidth="0.8" />
      <Tag x={127} y={58}>POTHOLE</Tag>
      <BoxL x={44} y={44} w={12} h={7} label="VEHICLE 0.98" />
      <path d="M0 50 L160 50 M0 80 L160 80" stroke={B} strokeWidth="0.5" strokeDasharray="2 2" />
    </g>
  ),
  inspectioniq: () => (
    <g>
      <rect x="0" y="0" width="160" height="100" fill="#0B1E5B" fillOpacity="0.22" />
      <Hot x={46} y={38} label="ΔT +18.4°C" />
      <Hot x={108} y={62} r={2.4} label="ΔT +9.1°C" />
      <Hot x={78} y={22} r={1.8} />
      <BoxL x={92} y={24} w={30} h={10} label="STRING FAULT" />
      <BoxL x={20} y={70} w={26} h={12} label="SOILING" color="#3D3D3D" />
    </g>
  ),
  ecowatch: () => (
    <g>
      <Grid />
      <path d="M40 58 C60 50 80 70 100 60" fill="none" stroke="#FF5A36" strokeWidth="6" strokeOpacity="0.28" strokeLinecap="round" />
      <Tag x={60} y={50}>OUTFALL PLUME</Tag>
      {[[24, 30, "pH 7.4"], [118, 40, "DO 6.2"], [86, 80, "BOD 2.8"]].map(([x, y, t]) => (
        <g key={t}>
          <circle cx={x} cy={y} r="2" fill={W} stroke={B} strokeWidth="0.8" />
          <Tag x={x + 3} y={y + 1}>{t}</Tag>
        </g>
      ))}
      <path d="M6 14 L60 8 L150 20 L154 92 L10 94 Z" fill="none" stroke={W} strokeWidth="0.6" strokeDasharray="2 2" />
    </g>
  ),
  secureiq: () => (
    <g>
      <BoxL x={56} y={18} w={18} h={66} label="HELMET ✓ VEST ✓" />
      <BoxL x={86} y={14} w={18} h={70} label="GLOVES ✕" color="#C4271D" />
      <polygon points="0,78 160,70 160,100 0,100" fill="#C4271D" fillOpacity="0.16" stroke="#C4271D" strokeWidth="0.6" strokeDasharray="2 2" />
      <Tag x={4} y={92} color="#C4271D">RESTRICTED ZONE · 3.2 m</Tag>
    </g>
  ),
  urbanwatch: () => (
    <g>
      <Grid />
      <polygon points="20,40 48,36 52,56 24,60" fill={B} fillOpacity="0.14" stroke={B} strokeWidth="0.7" />
      <Tag x={20} y={35}>ULPIN 17-0423</Tag>
      <polygon points="92,52 118,50 120,68 94,70" fill="#FF5A36" fillOpacity="0.25" stroke="#FF5A36" strokeWidth="0.7" />
      <Tag x={92} y={48}>NEW CONSTRUCTION</Tag>
      <Hot x={64} y={78} r={2.2} label="WASTE HOTSPOT" />
    </g>
  ),
};

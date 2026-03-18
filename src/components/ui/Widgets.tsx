import { MapPinIcon, ChevronRight } from "./Icons";

/* ─── Progress Bar ─── */
export function ProgressBar({ pct, color = "#6B8F4A" }: { pct: number; color?: string }) {
  return (
    <div className="h-2.5 bg-brand-cream-dark rounded-full overflow-hidden" style={{ background: "#E8E3DE" }}>
      <div
        className="h-full rounded-full transition-[width] duration-700"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

/* ─── Nonprofit Row ─── */
interface NonprofitRowProps {
  name: string;
  desc: string;
  amount: number;
  color: string;
}

export function NonprofitRow({ name, desc, amount, color }: NonprofitRowProps) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-brand-rule">
      <div
        className="w-11 h-11 rounded-md flex-shrink-0 flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
      >
        <span className="text-white font-bold text-lg">{name[0]}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-[13px] text-brand-dark">{name}</div>
        <div className="text-[11px] text-brand-brown-light truncate">{desc}</div>
      </div>
      <div className="text-[13px] font-semibold text-brand-dark whitespace-nowrap">
        ${amount}/month
      </div>
    </div>
  );
}

/* ─── Map Pin with Label ─── */
export function MapPinLabel({ label, x, y }: { label: string; x: string; y: string }) {
  return (
    <div
      className="absolute z-[2]"
      style={{ left: x, top: y, transform: "translate(-50%, -100%)" }}
    >
      <div className="flex items-center gap-1 whitespace-nowrap">
        <MapPinIcon />
        <span className="bg-white px-2 py-0.5 rounded-md text-[11px] font-semibold text-brand-dark shadow-sm">
          {label}
        </span>
      </div>
    </div>
  );
}

/* ─── Map Area ─── */
interface MapAreaProps {
  pins: { x: string; y: string; label: string }[];
  className?: string;
}

export function MapArea({ pins, className = "" }: MapAreaProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[10px] ${className}`}
      style={{ background: "linear-gradient(135deg, #D8CEBC, #C8BFA8)" }}
    >
      {/* Road textures */}
      <svg width="100%" height="100%" className="absolute inset-0 opacity-15">
        <line x1="10%" y1="20%" x2="90%" y2="35%" stroke="#A09882" strokeWidth="2" />
        <line x1="15%" y1="60%" x2="85%" y2="50%" stroke="#A09882" strokeWidth="1.5" />
        <line x1="50%" y1="5%" x2="55%" y2="95%" stroke="#A09882" strokeWidth="1.5" />
        <line x1="30%" y1="10%" x2="25%" y2="90%" stroke="#A09882" strokeWidth="1" />
        <rect x="20%" y="25%" width="15%" height="20%" rx="3" fill="#B8C4A4" opacity="0.4" />
        <rect x="60%" y="55%" width="20%" height="15%" rx="3" fill="#B8C4A4" opacity="0.3" />
      </svg>
      {pins.map((p, i) => (
        <MapPinLabel key={i} label={p.label} x={p.x} y={p.y} />
      ))}
    </div>
  );
}

/* ─── Allocation Row ─── */
export function AllocationRow({ label, amount, pct }: { label: string; amount: string; pct: number }) {
  return (
    <div className="mb-1.5">
      <div className="flex justify-between text-[12px] mb-1">
        <span className="text-brand-dark font-medium">{label}</span>
        <span className="text-brand-dark font-semibold flex items-center gap-0.5">
          {amount} <ChevronRight size={12} />
        </span>
      </div>
      <ProgressBar pct={pct} />
    </div>
  );
}

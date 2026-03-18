interface LogoProps {
  size?: "sm" | "md";
  variant?: "brand" | "muted";
}

export default function Logo({ size = "md", variant = "brand" }: LogoProps) {
  const s = size === "sm" ? { icon: 20, text: 18 } : { icon: 26, text: 24 };
  const c = variant === "brand" ? "#6B4F3A" : "#8A7968";

  return (
    <div className="flex items-center gap-1.5">
      <svg width={s.icon} height={s.icon} viewBox="0 0 26 26" fill="none">
        <rect x="1" y="1" width="24" height="24" rx="5" stroke={c} strokeWidth="2" />
        <path d="M7 8h12M13 8v12" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M9 8v6c0 2.2 1.8 4 4 4s4-1.8 4-4V8"
          stroke={c}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span
        className="font-serif font-bold tracking-tight"
        style={{ fontSize: s.text, color: c, letterSpacing: -0.5 }}
      >
        Trellic
      </span>
    </div>
  );
}

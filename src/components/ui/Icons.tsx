export function ChevronRight({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth="2">
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}

export function MapPinIcon({ color = "#5A7247" }) {
  return (
    <svg width="22" height="28" viewBox="0 0 22 28" fill="none">
      <path
        d="M11 0C4.925 0 0 4.925 0 11c0 7.732 11 17 11 17s11-9.268 11-17C22 4.925 17.075 0 11 0z"
        fill={color}
      />
      <circle cx="11" cy="11" r="4" fill="white" />
    </svg>
  );
}

export function PerksIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#6B4F3A" strokeWidth="1.5">
      <rect x="1" y="1" width="16" height="16" rx="3" />
      <path d="M5 6h8M5 9h6M5 12h4" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="#5A7247">
      <rect width="16" height="16" rx="3" />
      <path d="M4 8l3 3 5-5" stroke="white" strokeWidth="2" fill="none" />
    </svg>
  );
}

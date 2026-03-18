"use client";

interface ButtonProps {
  variant?: "green" | "dark" | "outline";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Button({ variant = "green", children, className = "", onClick }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-sans font-semibold text-[15px] cursor-pointer transition-all duration-150 active:scale-[0.98]";

  const variants = {
    green:
      "bg-brand-green text-white border-none rounded-[var(--radius-btn)] px-8 py-3.5 hover:bg-brand-green-dark hover:-translate-y-px",
    dark:
      "bg-brand-dark text-white border-none rounded-[24px] px-6 py-2.5 text-sm hover:-translate-y-px hover:shadow-lg",
    outline:
      "bg-transparent text-brand-dark border-[1.5px] border-brand-dark rounded-[var(--radius-btn)] px-8 py-3.5 hover:bg-brand-dark/5",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}

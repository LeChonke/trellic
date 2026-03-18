"use client";

import { useState } from "react";
import { useScrolled } from "@/lib/hooks";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { navLinks } from "@/lib/constants";

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,.92)" : "rgba(245,240,235,.95)",
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${scrolled ? "#D4CFC9" : "transparent"}`,
      }}
    >
      <nav className="max-w-container mx-auto flex items-center justify-between h-16 px-6">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-[15px] font-medium">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-brand-dark no-underline hover:text-brand-brown transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-[15px] font-medium text-brand-dark no-underline">
            Sign in
          </a>
          <Button variant="dark">Get started</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="w-6 h-0.5 bg-brand-dark transition-transform duration-200"
            style={{
              transform: menuOpen ? "rotate(45deg) translateY(4px)" : "none",
            }}
          />
          <span
            className="w-6 h-0.5 bg-brand-dark transition-opacity duration-200"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="w-6 h-0.5 bg-brand-dark transition-transform duration-200"
            style={{
              transform: menuOpen ? "rotate(-45deg) translateY(-4px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-brand-rule px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="block text-[16px] font-medium text-brand-dark no-underline"
            >
              {link}
            </a>
          ))}
          <hr className="border-brand-rule" />
          <a href="#" className="block text-[15px] font-medium text-brand-dark no-underline">
            Sign in
          </a>
          <Button variant="green" className="w-full">
            Get started
          </Button>
        </div>
      )}
    </header>
  );
}

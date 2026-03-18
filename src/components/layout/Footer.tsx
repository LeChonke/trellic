import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-brand-dark py-12 px-6">
      <div className="max-w-container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <Logo variant="muted" />

        <div className="flex flex-wrap justify-center gap-8 text-[13px]">
          {["Product", "How it works", "For nonprofits", "Privacy", "Terms"].map((link) => (
            <a
              key={link}
              href="#"
              className="no-underline hover:text-white transition-colors"
              style={{ color: "#8A7968" }}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="text-[12px]" style={{ color: "#6B5F52" }}>
          © 2026 Trellic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

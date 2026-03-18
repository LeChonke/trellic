import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Trellic — Belong to Your City",
  description:
    "Support vetted local nonprofits, track neighborhood impact, and keep tax-ready records – all in one membership.",
  openGraph: {
    title: "Trellic — Belong to Your City",
    description:
      "Support vetted local nonprofits, track neighborhood impact, and keep tax-ready records.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans text-brand-dark bg-brand-cream antialiased">
        {children}
      </body>
    </html>
  );
}

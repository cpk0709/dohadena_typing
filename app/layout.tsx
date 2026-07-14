import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neon Type Arena — Type Like Thunder",
  description:
    "An English typing trainer where every keystroke detonates: particles, shockwaves, combos, overdrive mode and synthesized hit sounds.",
};

export const viewport: Viewport = {
  themeColor: "#05060f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

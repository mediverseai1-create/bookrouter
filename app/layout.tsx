import type { Metadata } from "next";
import { Fraunces, Figtree, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Fraunces({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700", "800", "900"] });
const body = Figtree({ variable: "--font-body", subsets: ["latin"] });
const label = JetBrains_Mono({ variable: "--font-label", subsets: ["latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  title: "BookRouter | Turn website visitors into booked meetings",
  description: "BookRouter identifies accounts on your site, answers questions, routes leads to the right rep and books the meeting.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${label.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}

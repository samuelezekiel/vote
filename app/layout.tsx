import type { Metadata } from "next";
import { Syne, Figtree } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["700", "800"] });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vote.samkiel.dev"),
  title: "samkiel for Software Director, NACOS OAU",
  description: "samkiel for Software Director, NACOS OAU. Software with intention, built by a builder.",
  openGraph: {
    title: "samkiel for Software Director, NACOS OAU",
    description: "Software with intention. Built by a builder.",
    images: ["/samkiel.svg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}

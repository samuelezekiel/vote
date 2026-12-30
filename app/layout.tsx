import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Music from "./music";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", weight: ["700", "800"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vote.samkiel.dev"),
  title: "samkiel | Software Director-elect, NACOS OAU",
  description: "Thank you, NACOSites. Samuel Ezekiel (samkiel) was elected Software Director of NACOS OAU with 473 votes to 357 on 18 December 2026. Now we build: Innovation Hub, a working NACOS platform, and skills that get students hired.",
  keywords: ["samkiel", "NACOS OAU", "Software Director", "Obafemi Awolowo University", "Innovation Hub"],
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "samkiel | Software Director-elect, NACOS OAU",
    description: "473 votes to 357. Thank you, NACOSites. Samuel Ezekiel (samkiel) is Software Director-elect of NACOS OAU. Now we build.",
    images: [{ url: "/og", width: 1200, height: 630, alt: "samkiel, Software Director-elect of NACOS OAU, 473 votes to 357" }],
  },
  openGraph: {
    title: "samkiel | Software Director-elect, NACOS OAU",
    description: "473 votes to 357. Thank you, NACOSites. Samuel Ezekiel (samkiel) is Software Director-elect of NACOS OAU. Now we build.",
    siteName: "samkiel, NACOS OAU Software Director-elect",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "samkiel, Software Director-elect of NACOS OAU, 473 votes to 357" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        {children}
        <Music />
        <Analytics />
      </body>
    </html>
  );
}

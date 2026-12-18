import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", weight: ["700", "800"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vote.samkiel.dev"),
  title: "NACOS OAU Elections | Come Vote at the Faculty",
  description: "NACOS OAU election day, Friday 18 December 2026 at the Faculty of Computing Science and Engineering, Obafemi Awolowo University. Bring your school ID or portal homepage and vote right.",
  keywords: ["NACOS OAU", "NACOS election", "Obafemi Awolowo University", "Faculty of Computing", "how to vote"],
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "NACOS OAU Elections | Come Vote",
    description: "Election day is Friday 18 December 2026 at the faculty. Bring your ID and vote right.",
    images: [{ url: "/og", width: 1200, height: 630, alt: "NACOS OAU elections, come vote at the faculty" }],
  },
  openGraph: {
    title: "NACOS OAU Elections | Come Vote",
    description: "Election day is Friday 18 December 2026 at the faculty. Bring your ID and vote right.",
    siteName: "NACOS OAU Elections",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "NACOS OAU elections, come vote at the faculty" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

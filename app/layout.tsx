import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", weight: ["700", "800"] });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vote.samkiel.dev"),
  title: "samkiel for Software Director, NACOS OAU | Vote samkiel",
  description: "Vote samkiel (Samuel Ezekiel) for Software Director, NACOS OAU, Faculty of Computing, Obafemi Awolowo University. Manifesto, proof of work and first 100 days. Software with intention, built by a builder.",
  keywords: ["samkiel", "Samuel Ezekiel", "NACOS OAU", "Software Director", "NACOS election", "Obafemi Awolowo University", "Faculty of Computing", "vote samkiel"],
  authors: [{ name: "Samuel Ezekiel", url: "https://samkiel.dev" }],
  alternates: { canonical: "https://vote.samkiel.dev" },
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "samkiel for Software Director, NACOS OAU",
    description: "Software with intention. Built by a builder. Vote samkiel.",
    images: [{ url: "/og", width: 1200, height: 630, alt: "samkiel for Software Director, NACOS OAU" }],
  },
  openGraph: {
    title: "samkiel for Software Director, NACOS OAU",
    description: "Software with intention. Built by a builder. Vote samkiel for Software Director, NACOS OAU.",
    url: "https://vote.samkiel.dev",
    siteName: "Vote samkiel",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "samkiel for Software Director, NACOS OAU" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Samuel Ezekiel",
          alternateName: "samkiel",
          url: "https://vote.samkiel.dev",
          jobTitle: "Software Engineer",
          affiliation: { "@type": "CollegeOrUniversity", name: "Obafemi Awolowo University" },
          sameAs: ["https://samkiel.dev", "https://github.com/samkiell"],
        }) }} />
        {children}
      <Analytics />
      </body>
    </html>
  );
}

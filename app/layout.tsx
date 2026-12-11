import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vote.samkiel.dev"),
  title: "samkiel for Software Director, NACOS OAU",
  description:
    "samkiel for Software Director, NACOS OAU. Software with intention.",
  openGraph: {
    title: "samkiel for Software Director, NACOS OAU",
    description: "Software with intention. Built by a builder.",
    images: ["/samkiel.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

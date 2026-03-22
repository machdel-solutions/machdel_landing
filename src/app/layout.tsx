import type { Metadata } from "next";
import { Jomolhari, Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jomolhari = Jomolhari({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Machdel | Build Better QA with Qaos",
  description:
    "Machdel is building Qaos, an intelligent quality assurance agent that tests your product like a human would.",
  openGraph: {
    title: "Machdel | Build Better QA with Qaos",
    description:
      "Meet Machdel and discover Qaos, our quality assurance agent for modern product teams.",
    type: "website",
    locale: "en_US",
    url: "https://machdel.com",
    siteName: "Machdel",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${manrope.variable} ${jomolhari.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}

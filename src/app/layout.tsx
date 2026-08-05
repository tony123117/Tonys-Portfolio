import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anthony Arum — Full Stack Developer & AI Engineer",
  description:
    "Portfolio of Anthony Arum — Full Stack Developer, Frontend Engineer, Backend Developer, AI Developer and Technology Instructor. A quiet, editorial digital experience.",
  keywords: [
    "Anthony Arum",
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Developer",
    "AI Developer",
    "Portfolio",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Anthony Arum" }],
  creator: "Anthony Arum",
  openGraph: {
    title: "Anthony Arum — Full Stack Developer & AI Engineer",
    description:
      "A quiet, editorial digital experience. Engineering, motion and intelligence.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anthony Arum — Full Stack Developer & AI Engineer",
    description: "A quiet, editorial digital experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const displayFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Pushpender Singh — Computer Science & Data Science",
  description:
    "Personal portfolio of Pushpender Singh, a Computer Science undergraduate interested in AI, data science, quantitative computing, and software engineering.",
  openGraph: {
    title: "Pushpender Singh — Computer Science & Data Science",
    description:
      "Computer Science undergraduate exploring software, data, and intelligence.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>{children}</body>
    </html>
  );
}

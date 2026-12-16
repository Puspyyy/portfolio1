import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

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
  themeColor: "#f7f6f2",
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
      <body className={`${inter.variable} ${manrope.variable}`}>{children}</body>
    </html>
  );
}

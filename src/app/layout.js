import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ROAST & STEAM — Specialty Coffee & Precision Extraction",
  description:
    "Small-batch specialty coffee, precision-roasted and brewed for peak aromatic clarity. Explore our origin roasts, calibrated extraction, and barista gear.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0908] text-[#F5EFE6] font-sans">
        {children}
      </body>
    </html>
  );
}

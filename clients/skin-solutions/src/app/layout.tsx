import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { brand } from "@/lib/brand";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      style={
        {
          "--background": brand.background,
          "--foreground": brand.foreground,
          "--muted": brand.muted,
          "--accent": brand.accent,
          "--accent-hover": brand.accentHover,
          "--gold": brand.gold,
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
import type { Metadata, Viewport } from "next";
import { Host_Grotesk, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { site, start } from "../content/site";
import "./globals.css";

const display = Host_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = { title: site.title, description: start.text };
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { OfflineWatcher } from "@/components/offline-screen";

export const metadata: Metadata = {
  title: "LOTS247 — India's First Roadside Legal Assistance Platform",
  description:
    "24×7 roadside legal assistance, compliance automation, challan management, and legal operations — all on a single platform built for fleets, mobility companies, and vehicle owners.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/montserrat-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans text-ink-900 antialiased">
        <SiteNav />
        {children}
        <SiteFooter />
        <OfflineWatcher />
      </body>
    </html>
  );
}

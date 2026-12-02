import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";

import { SiteFooter } from "@/components/footer";
import { siteConfig } from "@/lib/constants";

import "./global.css";

const inter = Inter({
  subsets: ["latin"],
});

const docsHomeCanonical = new URL("/docs/", `${siteConfig.url}/`).href;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteConfig.url}/`),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.tagline,
  alternates: {
    canonical: docsHomeCanonical,
  },
  icons: {
    icon: siteConfig.assets.favicon,
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* '/docs/search' must stay in sync with basePath in next.config.mjs */}
        <RootProvider search={{ options: { type: "static", api: "/docs/search" } }}>
          {children}
          <SiteFooter />
        </RootProvider>
      </body>
    </html>
  );
}

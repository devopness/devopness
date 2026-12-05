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

export const metadata: Metadata = {
  // Resolves relative canonical and OG URLs under `/docs/` (see next.config.mjs `basePath`).
  metadataBase: new URL(siteConfig.docsUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.tagline,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: siteConfig.assets.favicon,
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* '/docs/search.json' must stay in sync with basePath in next.config.mjs */}
        <RootProvider search={{ options: { type: "static", api: "/docs/search.json" } }}>
          {children}
          <SiteFooter />
        </RootProvider>
      </body>
    </html>
  );
}

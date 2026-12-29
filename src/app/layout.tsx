import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";

import {
  Amatic_SC,
  Crimson_Pro,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Kalam,
} from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import Script from "next/script";
import SiteFooter from "@/components/footer";
// import LenisInit from '@/components/lenis-init';
import Header from "@/components/header";
import PageTransition from "@/components/page-transition";
import { AUTHOR, SITE_URL } from "@/lib/seo";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const amaticSC = Amatic_SC({
  variable: "--font-amatic-sc",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const DEFAULT_DESCRIPTION =
  "Julio Ramirez is a Software Engineer focused on frontend web, based in Santiago, Chile. Portfolio of interactive crafts, journal posts and experience with React, TypeScript, Next.js, GSAP and Three.js.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Julio Ramirez | Software Engineer focused on Frontend",
    template: "%s | Julio Ramirez",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "frontend engineer",
    "react developer",
    "typescript developer",
    "nextjs developer",
    "motion design",
    "gsap animations",
    "three.js developer",
    "web animations",
    "ui/ux developer",
    "javascript engineer",
    "modern web development",
    "chile developer",
    "remote frontend developer",
  ],
  applicationName: "Julio Ramirez",
  authors: [{ name: AUTHOR.name, url: SITE_URL }],
  creator: "Julio Ramirez",
  publisher: "Julio Ramirez",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  category: "Technology",
  classification: "Portfolio Website",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    noarchive: false,
    nosnippet: false,
    noimageindex: false,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Julio Ramirez | Software Engineer focused on Frontend",
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: "Julio Ramirez",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Julio Ramirez | Software Engineer focused on Frontend",
    description: DEFAULT_DESCRIPTION,
    site: "@juliorafre",
    creator: "@juliorafre",
    images: ["/twitter-image.png"],
  },
  verification: {
    other: { "msvalidate.01": "70C033242786AEABC0711FA439361D2B" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F7" },
    { media: "(prefers-color-scheme: dark)", color: "#181818" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      style={{ viewTransitionName: "portfolio-page" }}
    >
      <body
        className={`${instrumentSerif.variable} ${crimsonPro.variable} ${inter.variable} ${jetBrainsMono.variable} ${amaticSC.variable} ${kalam.variable} grid grid-rows-[auto_1fr_auto] overflow-y-scroll bg-[#F7F7F7] pb-15 font-inter antialiased md:pb-0 dark:bg-background-dark`}
      >
        {/*  <LenisInit /> */}
        <PageTransition />
        <Header />
        <main className="relative row-start-2 min-h-dvh min-w-0 md:min-h-max">
          {children}
        </main>
        <SiteFooter />
        {process.env.NODE_ENV === "production" && (
          <Script
            data-cf-beacon='{"token": "a01a229b64994eb891953c8b0dda26fd"}'
            id="cloudflare-analytics"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
          />
        )}
        <SpeedInsights />
      </body>
    </html>
  );
}

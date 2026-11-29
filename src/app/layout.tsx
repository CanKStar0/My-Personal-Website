import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-context";
import { FluidCanvasToggle } from "@/components/fluid-canvas-toggle";
import { SiteEffects } from "@/components/site-effects";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://canpolatkaya.com";
const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-JLWJFQ732B";
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F9F9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Canpolat Kaya | Full-Stack Developer & Özel Yazılım",
    template: "%s | Canpolat Kaya",
  },
  description:
    "Özel yazılım, web scraping, yapay zekâ otomasyonu, API ve Next.js geliştirme alanlarında ürün odaklı Full-Stack Developer.",
  alternates: {
    canonical: siteUrl,
    languages: { tr: siteUrl, en: `${siteUrl}/en`, "x-default": siteUrl },
  },
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  authors: [{ name: "Canpolat Kaya", url: siteUrl }],
  creator: "Canpolat Kaya",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "Canpolat Kaya",
    title: "Canpolat Kaya | Full-Stack Developer & Özel Yazılım",
    description:
      "Özel yazılım, web scraping, yapay zekâ otomasyonu, API ve Next.js geliştirme alanlarında ürün odaklı Full-Stack Developer.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Canpolat Kaya - Full-Stack Developer ve Özel Yazılım",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Canpolat Kaya | Full-Stack Developer & Özel Yazılım",
    description:
      "Özel yazılım, web scraping, yapay zekâ otomasyonu, API ve Next.js geliştirme alanlarında ürün odaklı Full-Stack Developer.",
    images: [`${siteUrl}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${plusJakartaSans.variable} overflow-x-clip w-full`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" href="https://canpolatkaya.com/llms.txt" title="LLM Knowledge Graph" />
        <link rel="alternate" type="text/plain" href="https://canpolatkaya.com/llms-full.txt" title="LLM Full Documentation" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (typeof window !== 'undefined') {
                  document.documentElement.lang = window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? 'en' : 'tr';
                  window.history.scrollRestoration = 'manual';
                  window.scrollTo(0, 0);
                  if (window.location.hash) {
                    window.history.replaceState(null, "", window.location.pathname + window.location.search);
                  }
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen w-full overflow-x-clip antialiased bg-background text-foreground transition-colors duration-300" suppressHydrationWarning>
        {process.env.NODE_ENV === "production" && (
          <>
            <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
                    window.dataLayer = window.dataLayer || [];
                    window.gtag = function gtag(){window.dataLayer.push(arguments);};
                    window.gtag('js', new Date());
                    window.gtag('config', '${gaId}');
                  }
                `,
              }}
            />
            <AnalyticsTracker />
          </>
        )}
        <ThemeProvider>
          <LanguageProvider>
            <SiteEffects />
            <FluidCanvasToggle />
            <div className="relative z-10 flex min-h-screen w-full flex-col overflow-x-clip">
              {children}
            </div>
            <MobileBottomNav />
            <Toaster 
              theme="dark" 
              position="bottom-center"
              toastOptions={{
                style: {
                  background: "rgba(9, 9, 11, 0.9)",
                  border: "1px solid rgba(220, 38, 38, 0.4)",
                  color: "#f4f4f5",
                  backdropFilter: "blur(8px)",
                }
              }}
            />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

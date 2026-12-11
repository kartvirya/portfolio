import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
const bodyFont = localFont({ src: "../../public/fonts/CabinetGrotesk-Medium.ttf", variable: "--portfolio-body", display: "swap" });
const displayFont = localFont({ src: "../../public/fonts/ClashDisplay-Semibold.ttf", variable: "--portfolio-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | ${DATA.role}`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  keywords: [
    "Bikash Sharma",
    "Full Stack Developer",
    "UI/UX Developer",
    "SvelteKit",
    "Django",
    "Next.js",
    "React",
    "Penetration Testing",
    "Bug Bounty",
    "SEO",
    "Kathmandu",
    "Nepal",
  ],
  creator: DATA.name,
  publisher: DATA.name,
  authors: [{ name: DATA.name, url: DATA.url }],
  alternates: {
    canonical: DATA.url,
  },
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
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
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/me.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased relative",
          bodyFont.variable,
          displayFont.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <div className="site-shell mx-auto">
              {children}
            </div>
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

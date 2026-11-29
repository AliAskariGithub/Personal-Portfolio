import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import FloatingCTAs from "@/components/FloatingCTAs";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CustomCursor from "@/components/layout/CustomCursor";
import SiteNavigation from "@/components/layout/SiteNavigation";
import Preloader from "@/components/layout/Preloader";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 800",
  variable: "--font-inter",
  display: "swap",
});

const interTight = localFont({
  src: "./fonts/inter-tight-latin.woff2",
  weight: "500 800",
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "400 700",
  variable: "--font-label",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aliaskari.xyz/"),
  title: {
    default: "Ali Askari — Agentic AI Developer & Full-Stack Engineer",
    template: "%s | Ali Askari",
  },
  description: "Karachi-based Agentic AI Developer and Full-Stack Engineer building intelligent software, AI automation, and creative digital brands.",
  alternates: {
    canonical: "https://aliaskari.xyz/",
  },
  verification: {
    google: "MdYI1tXopBF9AAyfZgWEOrTNGd8DhP5QnJMB8EVO6p8",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@aliaskaridev",
    site: "@aliaskaridev",
    title: "Ali Askari — Agentic AI Developer & Full-Stack Engineer",
    description: "Karachi-based Agentic AI Developer and Full-Stack Engineer building intelligent software, AI automation, and creative digital brands.",
    images: ["/hero/hero-front.jpg"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aliaskari.xyz/",
    siteName: "Ali Askari",
    title: "Ali Askari — Agentic AI Developer & Full-Stack Engineer",
    description: "Karachi-based Agentic AI Developer and Full-Stack Engineer building intelligent software, AI automation, and creative digital brands.",
    images: [
      {
        url: "/hero/hero-front.jpg",
        width: 1280,
        height: 720,
        alt: "Ali Askari — Agentic AI & Design Engineer",
      },
    ],
  },
  icons: {
    icon: '/profile.jpg',
    apple: '/profile.jpg',
    shortcut: '/profile.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ali Askari",
    alternateName: "Syed Ali Askari Zaidi",
    url: "https://aliaskari.xyz/",
    image: "https://aliaskari.xyz/profile.jpg",
    jobTitle: "Agentic AI Developer & Full-Stack Engineer",
    sameAs: [
      "https://github.com/AliAskariGithub",
      "https://www.linkedin.com/in/aliaskaridev",
      "https://x.com/aliaskaridev",
      "https://www.instagram.com/aliaskaridev",
      "https://www.facebook.com/aliaskaridev",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-bg text-white min-h-screen relative font-sans selection:bg-[#FF492D]/30 selection:text-white">
        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <SiteNavigation />
        {children}
        <FloatingCTAs />
      </body>
    </html>
  );
}

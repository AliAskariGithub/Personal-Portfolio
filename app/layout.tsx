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
  description:
    "Karachi-based Agentic AI Developer, Forward Deployed Engineer, and Full-Stack Builder crafting autonomous AI workers, Next.js platforms, and brand systems.",
  authors: [{ name: "Ali Askari", url: "https://aliaskari.xyz" }],
  creator: "Ali Askari",
  publisher: "Ali Askari",
  category: "Technology",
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
    alternateName: ["Syed Ali Askari Zaidi", "aliaskaridev"],
    url: "https://aliaskari.xyz/",
    image: "https://aliaskari.xyz/profile.jpg",
    email: "mailto:syedaliaskarizaidi1@gmail.com",
    telephone: "+92-319-2046516",
    jobTitle: "Agentic AI Developer & Full-Stack Engineer",
    description:
      "Agentic AI Developer, Forward Deployed Engineer, Full-Stack Developer (Next.js, TypeScript, FastAPI, PostgreSQL), and National-Level Brand Designer from Karachi, Pakistan.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressRegion: "Sindh",
      addressCountry: "Pakistan",
    },
    knowsAbout: [
      "Agentic AI",
      "Autonomous AI Workers",
      "Model Context Protocol (MCP)",
      "Retrieval-Augmented Generation (RAG)",
      "Forward Deployed Engineering (FDE)",
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Brand & Graphic Design",
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "GIAIC — Governor Initiative for AI, Web 3.0 & Metaverse",
      },
      {
        "@type": "EducationalOrganization",
        name: "MITI — Memon Industrial & Technical Institute",
      },
    ],
    award: "4th Position in Pakistan — National Level Competition World Shanghai 2026 (Graphic Design)",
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

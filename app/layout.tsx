import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import FloatingCTAs from "@/components/FloatingCTAs";
import ScrollProgress from "@/components/ScrollProgress";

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
    images: ["/profile.jpg"],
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
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Ali Askari — Agentic AI Developer",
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
      "https://www.nexugemagency.com",
    ],
    worksFor: {
      "@type": "Organization",
      name: "NexuGem Agency",
      url: "https://www.nexugemagency.com",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-bg min-h-screen relative">
        <ScrollProgress />
        <NavBar />
        {children}
        <FloatingCTAs />
      </body>
    </html>
  );
}

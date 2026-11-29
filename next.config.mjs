/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,

  // Fix Windows race condition where parallel workers read .next/server too early
  experimental: {
    workerThreads: false,
    cpus: 1,
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600, s-maxage=86400" },
        ],
      },
    ];
  },

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },

      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },

      // shadcn/ui
      {
        protocol: "https",
        hostname: "ui.shadcn.com",
      },

      // Zustand
      {
        protocol: "https",
        hostname: "zustand-demo.pmnd.rs",
      },

      // JWT
      {
        protocol: "https",
        hostname: "jwt.io",
      },

      // Better Auth
      {
        protocol: "https",
        hostname: "www.better-auth.com",
      },

      // Neon
      {
        protocol: "https",
        hostname: "neon.com",
      },

      // SQLModel
      {
        protocol: "https",
        hostname: "sqlmodel.tiangolo.com",
      },

      // Qdrant
      {
        protocol: "https",
        hostname: "qdrant.tech",
      },

      // OpenAI
      {
        protocol: "https",
        hostname: "openai.com",
      },

      // LangChain
      {
        protocol: "https",
        hostname: "www.langchain.com",
      },

      // Groq
      {
        protocol: "https",
        hostname: "groq.com",
      },

      // MCP
      {
        protocol: "https",
        hostname: "modelcontextprotocol.io",
      },

      // Anthropic
      {
        protocol: "https",
        hostname: "www.anthropic.com",
      },
    ],
  },
};

export default nextConfig;

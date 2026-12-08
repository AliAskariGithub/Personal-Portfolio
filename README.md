# Ali Askari — Agentic AI Developer, Full-Stack Engineer & Brand Designer

Official portfolio website for **Ali Askari (Syed Ali Askari Zaidi)** — built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **Three.js**, and an embedded **Groq AI Portfolio Assistant**.

Live Website: [https://aliaskari.xyz](https://aliaskari.xyz)

---

## Highlights & Capabilities

- **Editorial Motion & Interactive 3D**:
  - Scroll-driven hero narrative with interactive `GradientASCII` shaders, `ArcParallaxCurtain`, `ScrollTextReveal`, `BorderGlow`, `PixelCard`, and a physics-enabled 3D `Lanyard` card (`Three.js`).
  - Smooth parallax section transitions across Hero, About, Philosophy, Services, Selected Works, Case Studies, Experience, Tech Stack, Testimonials, and Engineering Notes.
- **Embedded Groq AI Portfolio Assistant**:
  - Slide-out conversational drawer (`FloatingCTAs.tsx`) backed by `/api/chat` (`lib/assistant/groqClient.ts` + `lib/assistant/knowledgeBase.ts`) with smart intent/action triggers and automatic rule-based fallback.
- **20 Shipped Works & Interactive Lightboxes**:
  - 17 full-stack & Agentic AI projects (including **Learning Partner**, **FURNI.TURE®**, **April Store**, **AI Todo Application**, **AI-Spec Driven Book**, **Digital FTE — AI Employee**, and **Career House Schooling System**) plus 3 multi-slide graphic design galleries (**Branding & Identity**, **Logofolio**, **Social Media**).
- **Structured Case Studies & Engineering Notes**:
  - 5 architectural case studies detailing problem, architecture, and measurable outcomes.
  - 10 Markdown-formatted engineering notes covering **Graphic Design Trends 2026**, **Generative AI for Designers**, the **AI Agent Era**, the **AI Worker Era**, and **Forward Deployed Engineering (FDE)**.
- **Dedicated Multi-Page Architecture**:
  - Routes for `/`, `/about`, `/services`, `/projects`, `/case-studies`, `/tools` (71 production technologies), `/experience`, `/achievements`, `/testimonials`, `/blog`, `/blog/[slug]`, and `/contact` (with direct copyable contact details, social links, inquiry form, and FAQ accordion).

---

## SEO & GEO (Generative Engine Optimization)

Built to rank across traditional search engines (Google, Bing) and be accurately cited by AI search engines (ChatGPT, Perplexity, Gemini, Claude, Copilot):

- **AI Crawler & Bot Access** ([app/robots.ts](app/robots.ts)): Explicitly welcomes `Googlebot`, `Google-Extended`, `Bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, and `Applebot`.
- **LLM Discovery File** ([public/llms.txt](public/llms.txt)): Machine-readable Markdown brief summarizing identity, credentials, services, projects, case studies, and engineering notes.
- **Dynamic Sitemap & Web Manifest**: [app/sitemap.ts](app/sitemap.ts) generates URLs for all static pages and dynamic `/blog/[slug]` entries; [app/manifest.ts](app/manifest.ts) configures PWA metadata.
- **Comprehensive JSON-LD Structured Data** ([lib/seo/schema.ts](lib/seo/schema.ts)):
  - Global `Person` entity with location, affiliations (`GIAIC`, `MITI`), awards, and `knowsAbout`.
  - Per-route `WebPage` (`SpeakableSpecification`), `BreadcrumbList`, `ProfessionalService` + `OfferCatalog`, `CollectionPage` + `ItemList`, `FAQPage`, `ContactPage`, `AggregateRating` + `Review`, `Blog` + ISO-8601 `BlogPosting` schemas.
- **Open Graph, Twitter Cards & Security Headers**: Configured across all routes and [next.config.mjs](next.config.mjs) (`image/avif`, `image/webp`, compression, `X-Content-Type-Options`, `Referrer-Policy`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `14.2.35` (App Router), React `18`, TypeScript `5` |
| **Styling & Typography** | Tailwind CSS `3.4`, local `Inter`, `Inter Tight`, `Space Grotesk` (`next/font/local`) |
| **Animation & 3D** | Framer Motion `11`, GSAP `3.15`, Three.js `0.187` |
| **AI Assistant** | Groq API (`lib/assistant/groqClient.ts`) with custom portfolio knowledge base |
| **Icons & Alerts** | `react-feather`, `react-icons`, `sweetalert2` |

---

## Project Structure

```text
├── app/
│   ├── about/               # About page & interactive 3D lanyard + CV download
│   ├── achievements/        # Awards, certifications & mentorship timeline
│   ├── api/chat/            # Groq-powered AI portfolio assistant endpoint
│   ├── blog/                # Engineering notes index & dynamic [slug] Markdown pages
│   ├── case-studies/        # 5 technical architecture case studies
│   ├── contact/             # Contact channels, social links, inquiry form & FAQ
│   ├── experience/          # Work & mentorship history
│   ├── projects/            # Searchable/filterable archive of 20 works
│   ├── services/            # Detailed capabilities & engagement scopes
│   ├── testimonials/        # Client & collaborator reviews
│   ├── tools/               # 71 production technologies across 7 categories
│   ├── layout.tsx           # Root metadata, fonts, Person JSON-LD, navigation & CTAs
│   ├── manifest.ts          # PWA web manifest
│   ├── page.tsx             # Home page with WebPage, WebSite & FAQPage schemas
│   ├── robots.ts            # Search & AI crawler rules
│   └── sitemap.ts           # Dynamic XML sitemap
├── components/
│   ├── layout/              # PageShell, SiteNavigation, SiteFooter, CustomCursor, Preloader
│   ├── motion/              # GradientASCII, BorderGlow, PixelCard, Lanyard, Orb, Primitives
│   ├── sections/            # Home page editorial & parallax sections
│   └── shared/              # ContactForm, TechIcon
├── data/                    # Typed portfolio datasets (projects, blog, caseStudies, tools, faq, etc.)
├── lib/
│   ├── assistant/           # Groq API client & rule-based fallback knowledge base
│   ├── constants/           # Site configuration & links
│   └── seo/                 # Reusable Schema.org JSON-LD builders
└── public/                  # Static assets, project screenshots, graphic galleries, PDFs & llms.txt
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional, for live Groq chat replies):**
   Create a `.env.local` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key
   ```
   *(If omitted, `/api/chat` gracefully falls back to the built-in rule-based portfolio responder.)*

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run checks & production build:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   npm start
   ```

---

## Connect with Ali Askari

- **Portfolio**: [https://aliaskari.xyz](https://aliaskari.xyz)
- **GitHub**: [@AliAskariGithub](https://github.com/AliAskariGithub)
- **LinkedIn**: [/in/aliaskaridev](https://www.linkedin.com/in/aliaskaridev)
- **X (Twitter)**: [@aliaskaridev](https://x.com/aliaskaridev)
- **Instagram**: [@aliaskaridev](https://www.instagram.com/aliaskaridev)
- **Email**: [syedaliaskarizaidi1@gmail.com](mailto:syedaliaskarizaidi1@gmail.com)

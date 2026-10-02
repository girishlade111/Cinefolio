# Cinefolio

Cinefolio is a modern, interactive movie discovery web app built with **Next.js 15** and **React 18**. Browse movies, search by title, view details with trailers, manage a persistent personal watchlist, and get **AI-powered movie recommendations** via Genkit (Google Gemini).

## Features

- **Browse movies** — curated movie catalog with genre, year, and rating
- **Search** — find movies by title instantly
- **Movie details** — dedicated pages (`/movie/[id]`) with poster, description, and embedded video player
- **Personal watchlist** — add/remove movies; persists in the browser via localStorage
- **AI movie recommender** (`/recommendations`) — Genkit server flow (`getMovieRecommendations`) backed by `googleai/gemini-2.5-flash`; suggests movies from your viewing history
- **Responsive UI** — shadcn/ui + Radix primitives, Tailwind CSS, Framer Motion animations, dark cinematic theme

## Tech Stack

- Next.js 15.3 (App Router), React 18, TypeScript
- Genkit 1.x + `@genkit-ai/googleai` (Gemini 2.5 Flash) for AI recommendations
- Tailwind CSS 3.4, shadcn/ui (Radix UI), Framer Motion, lucide-react
- Firebase SDK (installed; client-side usage), react-hook-form + zod

## Quick Start

```bash
git clone https://github.com/girishlade111/Cinefolio.git
cd Cinefolio
npm install
npm run dev          # dev server on http://localhost:9002
```

## Environment Variables

The AI recommender needs a Google AI API key:

```
GOOGLE_GENAI_API_KEY=<your-gemini-api-key>
```

Without it, the app runs but the `/recommendations` page's AI suggestions fail. Movie browsing, details, and the watchlist work without any keys.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Home / movie browser
│   ├── layout.tsx          # Root layout + theme
│   ├── globals.css         # Tailwind + global styles
│   ├── movie/[id]/page.tsx # Movie detail pages
│   ├── recommendations/    # AI recommendations page
│   └── watchlist/          # Watchlist page
├── ai/
│   ├── genkit.ts           # Genkit init (gemini-2.5-flash)
│   └── flows/
│       └── movie-recommendations.ts  # 'use server' recommendation flow
├── components/
│   ├── ai-recommender.tsx  # AI recommendation UI
│   ├── movie-browser.tsx   # Browse + search UI
│   ├── movie-card.tsx      # Movie card
│   ├── site-layout.tsx     # Shared layout
│   └── ui/                 # shadcn/ui primitives
```

## Deploy Notes

- **Server features**: the AI recommender is a Next.js Server Action — it cannot be statically exported. Deploy to a platform with Node SSR support (e.g. **Netlify** with the Next.js runtime, Vercel, or Cloudflare Workers).
- Set `GOOGLE_GENAI_API_KEY` in the hosting environment before deploying, otherwise the recommendations page errors at runtime.
- No database is used; the watchlist is browser-local.

## Available Scripts

```bash
npm run dev          # dev server (turbopack, port 9002)
npm run build        # production build
npm run start        # serve production build
npm run typecheck    # tsc --noEmit
npm run lint         # next lint
npm run genkit:dev   # Genkit dev UI for testing flows
```

---

**Built by [Girish Lade](https://ladestack.in)** — Web Developer, UI/UX Designer & AI Tools Creator.

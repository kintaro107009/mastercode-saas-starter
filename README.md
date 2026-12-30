# Mastercode SaaS Starter

**Production-ready SaaS boilerplate** built with Next.js 15, TypeScript, Supabase, Tailwind CSS and OpenAI.

Built and maintained by **[Mastercode](https://github.com/kintaro107009)** — the IT division of Masterwood Création SRL (Brussels, Belgium).

---

## What's inside

- **Next.js 15** with App Router and React Server Components
- **TypeScript** strict mode throughout
- **Tailwind CSS** for styling
- **Supabase** for auth + Postgres database
- **OpenAI SDK** integration with streaming chat endpoint (Vercel AI SDK)
- **Vercel-ready** deployment config
- Clean folder structure, production conventions

## Project structure

```
├── app/                     # Next.js App Router
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── globals.css          # Global styles + Tailwind
│   ├── dashboard/           # Protected dashboard
│   │   └── page.tsx
│   └── api/
│       └── chat/
│           └── route.ts     # Streaming AI chat endpoint
├── components/              # Reusable UI components
│   ├── Hero.tsx
│   └── Features.tsx
├── lib/                     # Shared utilities
│   └── supabase.ts          # Supabase client factory
├── .env.example             # Environment template
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Quick start

```bash
# 1. Clone & install
git clone https://github.com/kintaro107009/mastercode-saas-starter.git
cd mastercode-saas-starter
npm install

# 2. Configure environment
cp .env.example .env.local
# Fill in your Supabase and OpenAI credentials

# 3. Run dev server
npm run dev
```

Open http://localhost:3000 — you're live.

## Environment variables

See `.env.example`. You'll need:

- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from your Supabase project dashboard
- `OPENAI_API_KEY` — from platform.openai.com

## Deployment

**Vercel** (recommended, zero-config):

```bash
npm install -g vercel
vercel
```

Set your env vars in the Vercel dashboard. Done.

## Extending

This starter is intentionally minimal but complete — add your own:

- Database tables → via Supabase dashboard or SQL migrations in `/supabase/migrations`
- API routes → `/app/api/<endpoint>/route.ts`
- Protected pages → copy the auth pattern from `/app/dashboard/page.tsx`
- UI components → `/components/` (use Radix UI or shadcn/ui on top)

## License

MIT — use freely, credit appreciated.

---

**Need a custom SaaS, web app or AI integration built for your business?**

- Contact Mastercode: **m.belhasnioui.dev@gmail.com**
- Masterwood Création SRL · BCE 1022501150 · Brussels, Belgium

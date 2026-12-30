export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-50 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-white px-4 py-1.5 text-sm font-medium text-brand-900 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-brand-500" />
          Production-ready · Deploy in minutes
        </div>
        <h1 className="mt-8 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Ship your SaaS <span className="text-brand-500">faster</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          A minimal, modern SaaS starter built with Next.js 15, TypeScript,
          Supabase and OpenAI. Authentication, dashboard, AI chat endpoint —
          everything you need to focus on your product, not the plumbing.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="/dashboard"
            className="rounded-lg bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-900"
          >
            Open dashboard
          </a>
          <a
            href="https://github.com/kintaro107009/mastercode-saas-starter"
            className="text-base font-semibold text-slate-700 hover:text-slate-900"
          >
            View on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

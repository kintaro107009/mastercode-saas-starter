const features = [
  {
    title: 'Next.js 15 + React 19',
    description: 'App Router, Server Components, streaming — all the modern bits.',
    icon: '⚡'
  },
  {
    title: 'Supabase auth & DB',
    description: 'Postgres, Row Level Security, auth providers out of the box.',
    icon: '🔐'
  },
  {
    title: 'OpenAI ready',
    description: 'Streaming chat endpoint wired with the Vercel AI SDK.',
    icon: '🧠'
  },
  {
    title: 'TypeScript strict',
    description: 'No any, no nonsense. Catch bugs before they ship.',
    icon: '🛡️'
  },
  {
    title: 'Tailwind CSS',
    description: 'Utility-first styling with a clean design system foundation.',
    icon: '🎨'
  },
  {
    title: 'Vercel-ready',
    description: 'One command deploy. Preview URLs for every branch.',
    icon: '🚀'
  }
];

export default function Features() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need, nothing you don't.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            A curated stack that works in production from day one.
          </p>
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-500/40 hover:shadow-md"
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { createClient } from '@/lib/supabase';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Signed in as <span className="font-medium text-slate-900">{user.email}</span>
          </p>
        </div>
        <form action="/api/signout" method="post">
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Sign out
          </button>
        </form>
      </header>

      <section className="mt-10 grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Active projects', value: '12' },
          { label: 'API calls this month', value: '48.2k' },
          { label: 'Open tickets', value: '3' }
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-6">
            <dt className="text-sm text-slate-500">{stat.label}</dt>
            <dd className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</dd>
          </div>
        ))}
      </section>
    </main>
  );
}

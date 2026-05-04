import Link from 'next/link';

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen md:grid-cols-[260px_1fr]">
      <aside className="border-r border-ink/10 bg-white/60 p-6 dark:border-white/10 dark:bg-white/5">
        <h1 className="font-heading text-3xl text-ink dark:text-white">Admin</h1>
        <nav className="mt-8 space-y-3 text-sm text-ink/70 dark:text-white/70">
          <Link href="/admin">Dashboard</Link><br />
          <Link href="/admin?tab=portfolio">Portfolio</Link><br />
          <Link href="/admin?tab=pages">Pages</Link><br />
          <Link href="/admin?tab=services">Services</Link><br />
          <Link href="/admin?tab=messages">Messages</Link><br />
          <Link href="/admin?tab=settings">Subtitle Settings</Link>
        </nav>
      </aside>
      <main className="bg-cream p-6 dark:bg-night md:p-10">{children}</main>
    </div>
  );
}

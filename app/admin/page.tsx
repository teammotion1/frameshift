import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';
import { AdminShell } from '@/components/admin-shell';
import { prisma } from '@/lib/db';

export default async function AdminPage() {
  const session = getAdminSession();
  if (!session) redirect('/admin/login');

  const [works, messages, services] = await Promise.all([
    prisma.portfolioItem.count(),
    prisma.contactMessage.count(),
    prisma.service.count()
  ]);

  return (
    <AdminShell>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ['Portfolio Items', works],
          ['Messages', messages],
          ['Services', services]
        ].map(([label, value]) => (
          <div key={label} className="soft-card p-6">
            <p className="text-sm text-ink/50 dark:text-white/50">{label}</p>
            <p className="mt-3 font-heading text-5xl text-ink dark:text-white">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="soft-card p-6">
          <h2 className="font-heading text-3xl text-ink dark:text-white">Content Manager</h2>
          <p className="mt-3 text-ink/72 dark:text-white/72">All main text can be managed through the API routes and database models. This panel is ready to extend with Tiptap.</p>
        </section>
        <section className="soft-card p-6">
          <h2 className="font-heading text-3xl text-ink dark:text-white">Subtitle Settings</h2>
          <p className="mt-3 text-ink/72 dark:text-white/72">Store API keys in environment variables and keep editable defaults in the settings table.</p>
        </section>
      </div>
    </AdminShell>
  );
}

import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-8 text-sm text-ink/65 dark:border-white/10 dark:text-white/65 md:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>Soft Motion Studio — motion design, template conversion, and subtitle styling.</p>
        <div className="flex flex-wrap gap-4">
          <Link href={siteConfig.telegram} target="_blank">Telegram</Link>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </div>
    </footer>
  );
}

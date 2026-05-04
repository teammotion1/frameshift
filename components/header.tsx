'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { navItems } from '@/lib/site';
import { Logo } from '@/components/logo';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/85 backdrop-blur-md dark:border-white/10 dark:bg-night/85">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8 lg:px-12">
        <Link href="/" className="flex items-center">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <motion.div key={item.href} whileHover={{ y: -2 }}>
              <Link href={item.href} className="text-sm text-ink/70 hover:text-ink dark:text-white/70 dark:hover:text-white">
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>
        <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 py-3 text-sm text-cream dark:bg-rose dark:text-ink">
          Hire Me
        </Link>
      </div>
    </header>
  );
}

'use client';

import { PortfolioItem } from '@prisma/client';
import { useState } from 'react';
import { Reveal } from '@/components/reveal';

export function FeaturedGrid({ items }: { items: PortfolioItem[] }) {
  const [active, setActive] = useState<PortfolioItem | null>(null);

  return (
    <section className="section-shell pt-0">
      <div className="content-shell">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Featured Portfolio</p>
            <h2 className="section-title">Selected motion pieces.</h2>
          </div>
        </Reveal>

        <div className="masonry-grid">
          {items.map((item) => (
            <Reveal key={item.id} className="masonry-item">
              <button onClick={() => setActive(item)} className="group block w-full overflow-hidden rounded-[28px] border border-ink/10 bg-white/60 text-left shadow-soft dark:border-white/10 dark:bg-white/5">
                <div className="relative overflow-hidden">
                  <img src={item.thumbnail} alt={item.title} loading="lazy" width="900" height="1200" className="h-auto w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/18" />
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <h3 className="font-heading text-2xl">{item.title}</h3>
                      <p className="text-sm text-white/80">{item.category}</p>
                    </div>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] backdrop-blur">Preview</span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div className="fixed inset-0 z-50 bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="mx-auto mt-8 max-w-4xl rounded-[30px] bg-cream p-4 dark:bg-night md:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-3xl text-ink dark:text-white">{active.title}</h3>
                <p className="text-sm text-ink/60 dark:text-white/60">{active.category} · {active.tags.join(', ')}</p>
              </div>
              <button onClick={() => setActive(null)} className="inline-flex min-h-11 items-center rounded-full border border-ink/10 px-4 text-sm text-ink dark:border-white/10 dark:text-white">Close</button>
            </div>
            <video controls className="aspect-video w-full rounded-[24px] bg-black">
              <source src={active.videoUrl} type="video/mp4" />
            </video>
            <p className="mt-4 text-ink/72 dark:text-white/72">{active.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}

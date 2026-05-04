'use client';

import { PortfolioItem } from '@prisma/client';
import { useMemo, useState } from 'react';

const filters = ['All', 'MOGRT', 'Apple Motion', 'DaVinci', 'Custom'];

export function PortfolioClient({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<PortfolioItem | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'All') return items;
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm ${filter === item ? 'border-transparent bg-ink text-cream dark:bg-rose dark:text-ink' : 'border-ink/10 text-ink dark:border-white/10 dark:text-white'}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="masonry-grid">
        {filtered.map((work) => (
          <div key={work.id} className="masonry-item">
            <button onClick={() => setActive(work)} className="soft-card block w-full overflow-hidden text-left">
              <img src={work.thumbnail} alt={work.title} width="900" height="1200" className="w-full object-cover" loading="lazy" />
              <div className="p-5">
                <h2 className="font-heading text-3xl text-ink dark:text-white">{work.title}</h2>
                <p className="mt-2 text-sm text-ink/60 dark:text-white/60">{work.category}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {work.tags.map((tag) => <span key={tag} className="rounded-full bg-sage/20 px-3 py-1 text-xs text-ink dark:text-white">{tag}</span>)}
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 bg-black/70 p-4 backdrop-blur-sm">
          <div className="mx-auto mt-8 max-w-4xl rounded-[30px] bg-cream p-4 dark:bg-night md:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-3xl text-ink dark:text-white">{active.title}</h3>
                <p className="text-sm text-ink/60 dark:text-white/60">{active.tags.join(', ')}</p>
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
    </>
  );
}

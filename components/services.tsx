import { Service } from '@prisma/client';
import { Reveal } from '@/components/reveal';

export function Services({ services }: { services: Service[] }) {
  return (
    <section className="section-shell">
      <div className="content-shell">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow">Services</p>
          <h2 className="section-title">Quietly polished workflows.</h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <Reveal key={service.id}>
              <article className="soft-card h-full p-6">
                <div className="mb-8 inline-flex rounded-full bg-rose/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-ink/70 dark:bg-rose/20 dark:text-white/70">
                  {String(service.order).padStart(2, '0')}
                </div>
                <h3 className="font-heading text-3xl text-ink dark:text-white">{service.title}</h3>
                <p className="mt-3 text-ink/72 dark:text-white/72">{service.description}</p>
                <p className="mt-6 text-sm uppercase tracking-[0.2em] text-sage dark:text-sage">{service.price}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

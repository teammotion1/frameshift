import Link from 'next/link';
import { Reveal } from '@/components/reveal';

export function Hero() {
  return (
    <section className="relative isolate min-h-[92vh] overflow-hidden">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80">
        <source src="https://res.cloudinary.com/demo/video/upload/dog.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(250,248,245,0.18),rgba(250,248,245,0.58),rgba(250,248,245,0.94))] dark:bg-[linear-gradient(to_bottom,rgba(23,22,20,0.2),rgba(23,22,20,0.62),rgba(23,22,20,0.96))]" />
      <div className="relative mx-auto flex min-h-[92vh] w-full max-w-7xl items-center px-5 py-20 md:px-8 lg:px-12">
        <Reveal className="max-w-4xl">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-ink/55 dark:text-white/55">Motion Designer · Template Systems · Subtitle Styling</p>
          <h1 className="font-heading text-[3.4rem] leading-[0.9] text-ink dark:text-white sm:text-[4.4rem] lg:text-[6.4rem]">
            Soft motion built for modern video.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/72 dark:text-white/72">
            Gallery-like motion systems, cross-platform template conversion, and AI subtitle workflows designed for creators, brands, and content teams.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/portfolio" className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 text-sm text-cream dark:bg-rose dark:text-ink">
              View Work
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full border border-ink/15 bg-white/70 px-6 py-3 text-sm text-ink dark:border-white/15 dark:bg-white/10 dark:text-white">
              Hire Me
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

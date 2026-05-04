import Link from 'next/link';
import { Reveal } from '@/components/reveal';

export function SubtitleTeaser() {
  return (
    <section className="section-shell">
      <div className="content-shell">
        <Reveal className="soft-card grid gap-8 p-8 md:grid-cols-[1.25fr_0.75fr] md:p-12">
          <div>
            <p className="eyebrow">AI Subtitle Tool</p>
            <h2 className="section-title">Transcribe, style, preview, export.</h2>
            <p className="mt-4 max-w-2xl text-ink/72 dark:text-white/72">
              Upload a short-form video, generate subtitles with Whisper-ready processing, adjust typography and position, then export SRT, VTT, or a burned-in preview.
            </p>
          </div>
          <div className="flex items-end md:justify-end">
            <Link href="/subtitle-tool" className="inline-flex min-h-11 items-center rounded-full bg-sage px-6 py-3 text-sm text-ink">
              Open the tool
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

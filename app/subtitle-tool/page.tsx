import { SubtitleTool } from '@/components/subtitle-tool';

export default function SubtitleToolPage() {
  return (
    <main className="section-shell">
      <div className="content-shell mb-10 max-w-3xl">
        <p className="eyebrow">AI Subtitle Generator</p>
        <h1 className="font-heading text-5xl text-ink dark:text-white">Upload, transcribe, style, export.</h1>
        <p className="mt-4 text-ink/72 dark:text-white/72">
          Built for Shorts and Reels. Choose a subtitle style, preview typography on top of your video, and export subtitle text instantly.
        </p>
      </div>
      <div className="content-shell">
        <SubtitleTool />
      </div>
    </main>
  );
}

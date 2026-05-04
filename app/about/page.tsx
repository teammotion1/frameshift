import { ToolsShowcase } from '@/components/tools-showcase';

const timeline = [
  ['2026', 'Independent motion designer focused on template systems and AI subtitle workflows.'],
  ['2024', 'Expanded into cross-platform conversions for Apple Motion and DaVinci Resolve.'],
  ['2022', 'Started building branded motion packages for creators and product teams.']
];

export default function AboutPage() {
  return (
    <main className="section-shell">
      <div className="content-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80" alt="Portrait of the motion designer" width="1000" height="1200" className="w-full rounded-[32px] object-cover shadow-card" />
        </div>
        <div>
          <p className="eyebrow">About</p>
          <h1 className="font-heading text-5xl text-ink dark:text-white">Soft craft, precise timing.</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/72 dark:text-white/72">
            I build motion systems that feel elegant on screen and practical in real production. My work sits between visual sensitivity and technical cleanup.
          </p>
          <div className="mt-8">
            <ToolsShowcase />
          </div>
          <div className="mt-10 space-y-5">
            {timeline.map(([year, text]) => (
              <div key={year} className="border-l border-rose pl-5">
                <p className="text-sm uppercase tracking-[0.2em] text-ink/50 dark:text-white/50">{year}</p>
                <p className="mt-2 text-ink/72 dark:text-white/72">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

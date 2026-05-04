import { getAllWorks } from '@/lib/content';
import { PortfolioClient } from '@/components/portfolio-client';

export default async function PortfolioPage() {
  const works = await getAllWorks();

  return (
    <main className="section-shell">
      <div className="content-shell">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow">Portfolio</p>
          <h1 className="font-heading text-5xl text-ink dark:text-white">Motion work across formats.</h1>
        </div>
        <PortfolioClient items={works} />
      </div>
    </main>
  );
}

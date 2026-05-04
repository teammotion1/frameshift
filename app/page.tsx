import { Hero } from '@/components/hero';
import { Services } from '@/components/services';
import { FeaturedGrid } from '@/components/featured-grid';
import { SubtitleTeaser } from '@/components/subtitle-teaser';
import { getFeaturedWorks, getServices } from '@/lib/content';

export default async function HomePage() {
  const [services, featured] = await Promise.all([getServices(), getFeaturedWorks()]);

  return (
    <main>
      <Hero />
      <Services services={services} />
      <FeaturedGrid items={featured} />
      <SubtitleTeaser />
    </main>
  );
}

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'change-me';
  const hash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash: hash },
    create: { email, passwordHash: hash }
  });

  const services = [
    {
      title: 'MOGRT Templates',
      description: 'Creation, cleanup, localization, and conversion-ready template packaging for Adobe workflows.',
      price: '$120+',
      order: 1
    },
    {
      title: 'Apple Motion Conversion',
      description: 'Accurate recreation of timing, typography, and easing for Apple Motion delivery.',
      price: '$150+',
      order: 2
    },
    {
      title: 'DaVinci Resolve Conversion',
      description: 'Resolve-friendly templates with clean structure and editable controls.',
      price: '$150+',
      order: 3
    },
    {
      title: 'Custom Template Creation',
      description: 'Original motion systems designed from scratch for brands, creators, and agencies.',
      price: '$250+',
      order: 4
    },
    {
      title: 'Editing Existing Templates',
      description: 'Retiming, redesign, troubleshooting, and cleanup for current projects.',
      price: '$80+',
      order: 5
    }
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: `seed-${service.order}` },
      update: service,
      create: { id: `seed-${service.order}`, ...service }
    }).catch(async () => {
      const existing = await prisma.service.findFirst({ where: { order: service.order } });
      if (!existing) await prisma.service.create({ data: service });
    });
  }

  const works = [
    {
      title: 'Silk Titles', slug: 'silk-titles', category: 'MOGRT', tags: ['titles','clean','brand'], thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80', videoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4', description: 'Elegant editorial title package for short-form campaigns.', featured: true
    },
    {
      title: 'Sage Launch Pack', slug: 'sage-launch-pack', category: 'Custom', tags: ['launch','promo','social'], thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80', videoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4', description: 'Launch toolkit with openers, lower thirds, and CTA frames.', featured: true
    },
    {
      title: 'Quiet Frames', slug: 'quiet-frames', category: 'DaVinci', tags: ['reels','shorts','minimal'], thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80', videoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4', description: 'Minimal subtitle and story-frame package for creators.', featured: true
    },
    {
      title: 'Motion Bloom', slug: 'motion-bloom', category: 'Apple Motion', tags: ['fashion','soft','story'], thumbnail: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80', videoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4', description: 'Soft fashion-focused transitions and type reveals.', featured: true
    },
    {
      title: 'Canvas Edit Kit', slug: 'canvas-edit-kit', category: 'Custom', tags: ['edit','kit','creator'], thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80', videoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4', description: 'Flexible editing package for recurring branded content.', featured: true
    },
    {
      title: 'Rose Grid', slug: 'rose-grid', category: 'MOGRT', tags: ['grid','ads','editorial'], thumbnail: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80', videoUrl: 'https://res.cloudinary.com/demo/video/upload/dog.mp4', description: 'Modular motion grid for product ads and social loops.', featured: true
    }
  ];

  for (const work of works) {
    await prisma.portfolioItem.upsert({
      where: { slug: work.slug },
      update: work,
      create: work
    });
  }

  await prisma.siteBlock.upsert({
    where: { key: 'home.hero' },
    update: { title: 'Hero', content: 'Motion systems, polished templates, and subtitle styling for modern video.' },
    create: { key: 'home.hero', title: 'Hero', content: 'Motion systems, polished templates, and subtitle styling for modern video.' }
  });
}

main().finally(() => prisma.$disconnect());

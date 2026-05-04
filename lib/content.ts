import { prisma } from '@/lib/db';

export async function getServices() {
  return prisma.service.findMany({ orderBy: { order: 'asc' } });
}

export async function getFeaturedWorks() {
  return prisma.portfolioItem.findMany({ where: { featured: true }, orderBy: { createdAt: 'desc' }, take: 6 });
}

export async function getAllWorks() {
  return prisma.portfolioItem.findMany({ orderBy: { createdAt: 'desc' } });
}

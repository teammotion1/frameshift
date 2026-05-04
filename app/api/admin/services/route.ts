import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  return NextResponse.json(await prisma.service.findMany({ orderBy: { order: 'asc' } }));
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = await prisma.service.create({ data: body });
  return NextResponse.json(result);
}

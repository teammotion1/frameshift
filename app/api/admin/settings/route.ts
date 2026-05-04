import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  return NextResponse.json(await prisma.siteSetting.findMany());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = await prisma.siteSetting.upsert({
    where: { key: body.key },
    update: { value: body.value },
    create: { key: body.key, value: body.value }
  });
  return NextResponse.json(result);
}

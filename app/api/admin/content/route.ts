import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  return NextResponse.json(await prisma.siteBlock.findMany());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = await prisma.siteBlock.upsert({
    where: { key: body.key },
    update: { title: body.title, content: body.content },
    create: { key: body.key, title: body.title, content: body.content }
  });
  return NextResponse.json(result);
}

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest) {
  const body = await request.json();
  await prisma.contactMessage.create({
    data: {
      name: body.name,
      email: body.email,
      projectType: body.projectType,
      message: body.message
    }
  });
  return NextResponse.json({ ok: true });
}

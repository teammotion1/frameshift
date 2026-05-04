import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { signAdminToken, verifyPassword } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const email = String(formData.get('email') || '');
  const password = String(formData.get('password') || '');

  const user = await prisma.adminUser.findUnique({ where: { email } });
  if (!user) return NextResponse.redirect(new URL('/admin/login', request.url));

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) return NextResponse.redirect(new URL('/admin/login', request.url));

  const token = signAdminToken({ id: user.id, email: user.email });
  const response = NextResponse.redirect(new URL('/admin', request.url));
  response.cookies.set('admin_token', token, { httpOnly: true, sameSite: 'lax', path: '/' });
  return response;
}

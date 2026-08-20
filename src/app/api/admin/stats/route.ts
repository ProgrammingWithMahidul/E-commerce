import { NextResponse } from 'next/server';
import { getAdminDashboardStats } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const stats = getAdminDashboardStats();
  return NextResponse.json(stats);
}

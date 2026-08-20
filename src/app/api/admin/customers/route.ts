import { NextResponse } from 'next/server';
import { getUsers, updateUserRoleOrStatus } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const users = getUsers();
  return NextResponse.json(users);
}

export async function PUT(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const { id, role, isActive } = await req.json();
    const updated = updateUserRoleOrStatus(id, { role, isActive });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 });
  }
}

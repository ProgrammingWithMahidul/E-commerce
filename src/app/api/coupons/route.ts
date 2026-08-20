import { NextResponse } from 'next/server';
import { getCoupons, createCoupon, deleteCoupon } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const coupons = getCoupons();
  return NextResponse.json(coupons);
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    if (!body.code || !body.discountValue) {
      return NextResponse.json({ error: 'Code and discount value are required' }, { status: 400 });
    }

    const coupon = createCoupon({
      code: body.code.toUpperCase(),
      discountType: body.discountType || 'PERCENTAGE',
      discountValue: parseFloat(body.discountValue),
      minOrderAmount: parseFloat(body.minOrderAmount || 0),
      maxDiscount: body.maxDiscount ? parseFloat(body.maxDiscount) : undefined,
      expirationDate: body.expirationDate,
      usageLimit: body.usageLimit ? parseInt(body.usageLimit, 10) : undefined,
      active: body.active !== undefined ? body.active : true,
    });

    return NextResponse.json(coupon, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create coupon' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (id) deleteCoupon(id);
  return NextResponse.json({ success: true });
}

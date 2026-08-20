import { NextResponse } from 'next/server';
import { validateCoupon } from '@/lib/store';

export async function POST(req: Request) {
  try {
    const { code, subtotal } = await req.json();
    if (!code) {
      return NextResponse.json({ error: 'Coupon code is required' }, { status: 400 });
    }

    const res = validateCoupon(code, subtotal || 0);
    if (!res.valid) {
      return NextResponse.json({ error: res.message || 'Invalid coupon' }, { status: 400 });
    }

    return NextResponse.json(res);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to apply coupon' }, { status: 500 });
  }
}

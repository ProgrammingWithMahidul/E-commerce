import { NextResponse } from 'next/server';
import { createOrder, getUserOrders, getAllOrders } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (user.role === 'ADMIN') {
    return NextResponse.json(getAllOrders());
  }

  return NextResponse.json(getUserOrders(user.id));
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';

  try {
    const body = await req.json();
    if (!body.customerName || !body.customerEmail || !body.shippingAddress || !body.items?.length) {
      return NextResponse.json({ error: 'Missing required order details' }, { status: 400 });
    }

    const order = createOrder({
      userId,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone || '+1 555-0100',
      shippingAddress: body.shippingAddress,
      items: body.items,
      subtotal: body.subtotal,
      discount: body.discount || 0,
      shippingFee: body.shippingFee || 0,
      tax: body.tax || 0,
      totalAmount: body.totalAmount,
      paymentMethod: body.paymentMethod || 'Stripe',
      couponCode: body.couponCode,
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

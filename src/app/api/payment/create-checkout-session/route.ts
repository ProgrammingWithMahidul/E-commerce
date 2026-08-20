import { NextResponse } from 'next/server';
import { createStripeCheckoutSession } from '@/lib/stripe';

export async function POST(req: Request) {
  try {
    const { orderId, orderNumber, totalAmount, customerEmail, items } = await req.json();

    if (!orderId || !totalAmount || !customerEmail) {
      return NextResponse.json({ error: 'Missing payment details' }, { status: 400 });
    }

    const session = await createStripeCheckoutSession({
      id: orderId,
      orderNumber,
      totalAmount,
      customerEmail,
      items: items || [],
    });

    return NextResponse.json(session);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create payment checkout session' }, { status: 500 });
  }
}

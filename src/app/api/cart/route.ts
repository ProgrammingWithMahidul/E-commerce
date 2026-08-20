import { NextResponse } from 'next/server';
import { getCart, addToCart, updateCartQuantity, removeFromCart } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1'; // Default guest / demo customer cart fallback
  const cart = getCart(userId);
  return NextResponse.json(cart);
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';
  try {
    const { productId, quantity } = await req.json();
    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    const cart = addToCart(userId, productId, quantity || 1);
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';
  try {
    const { itemId, quantity } = await req.json();
    const cart = updateCartQuantity(userId, itemId, quantity);
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update cart item' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';
  const { searchParams } = new URL(req.url);
  const itemId = searchParams.get('itemId');
  if (!itemId) {
    return NextResponse.json({ error: 'Item ID is required' }, { status: 400 });
  }
  const cart = removeFromCart(userId, itemId);
  return NextResponse.json(cart);
}

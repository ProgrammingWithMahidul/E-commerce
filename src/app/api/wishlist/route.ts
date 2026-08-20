import { NextResponse } from 'next/server';
import { getWishlist, toggleWishlist } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';
  const wishlist = getWishlist(userId);
  return NextResponse.json(wishlist);
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';
  try {
    const { productId } = await req.json();
    if (!productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    const result = toggleWishlist(userId, productId);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update wishlist' }, { status: 500 });
  }
}

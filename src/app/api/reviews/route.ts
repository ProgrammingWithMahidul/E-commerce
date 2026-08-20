import { NextResponse } from 'next/server';
import { getProductReviews, getAllReviews, addReview, deleteReview } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get('productId');
  const forAdmin = searchParams.get('admin') === 'true';

  if (forAdmin) {
    return NextResponse.json(getAllReviews());
  }

  if (!productId) {
    return NextResponse.json({ error: 'Product ID required' }, { status: 400 });
  }

  return NextResponse.json(getProductReviews(productId));
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  const userId = user?.id || 'user-cust-1';
  const userName = user?.name || 'Verified Customer';

  try {
    const { productId, rating, comment } = await req.json();
    if (!productId || !rating || !comment) {
      return NextResponse.json({ error: 'Rating and comment are required' }, { status: 400 });
    }

    const review = addReview(productId, userId, userName, rating, comment);
    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to post review' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (id) deleteReview(id);
  return NextResponse.json({ success: true });
}

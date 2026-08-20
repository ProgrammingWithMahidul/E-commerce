import { NextResponse } from 'next/server';
import { getProducts, createProduct } from '@/lib/store';
import { getSessionUser } from '@/lib/auth';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || undefined;
  const category = searchParams.get('category') || undefined;
  const brand = searchParams.get('brand') || undefined;
  const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
  const minRating = searchParams.get('minRating') ? parseFloat(searchParams.get('minRating')!) : undefined;
  const inStockOnly = searchParams.get('inStockOnly') === 'true';
  const sortBy = (searchParams.get('sortBy') as any) || 'newest';
  const page = searchParams.get('page') ? parseInt(searchParams.get('page')!, 10) : 1;
  const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!, 10) : 12;

  const result = getProducts({
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    sortBy,
    page,
    limit,
  });

  return NextResponse.json(result);
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    if (!body.name || !body.price || !body.categoryId || !body.sku) {
      return NextResponse.json({ error: 'Name, price, SKU, and category are required' }, { status: 400 });
    }

    const product = createProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

import {
  DemoProduct,
  DemoCategory,
  DemoBrand,
  DemoOrder,
  DemoCoupon,
  DemoReview,
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_BRANDS,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_ORDERS,
} from './demo-data';
import bcrypt from 'bcryptjs';

// In-memory persistent state during server runtime
let productsState: DemoProduct[] = [...INITIAL_PRODUCTS];
let categoriesState: DemoCategory[] = [...INITIAL_CATEGORIES];
let brandsState: DemoBrand[] = [...INITIAL_BRANDS];
let couponsState: DemoCoupon[] = [...INITIAL_COUPONS];
let reviewsState: DemoReview[] = [...INITIAL_REVIEWS];
let ordersState: DemoOrder[] = [...INITIAL_ORDERS];

export interface CartItemState {
  id: string;
  productId: string;
  quantity: number;
  product: DemoProduct;
}

// User store with default Admin & Customer accounts
export interface UserState {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  phone: string;
  role: 'ADMIN' | 'CUSTOMER';
  isActive: boolean;
  createdAt: string;
}

let usersState: UserState[] = [
  {
    id: 'user-admin-1',
    name: 'Platform Administrator',
    email: 'admin@eshop.com',
    passwordHash: bcrypt.hashSync('admin123', 10),
    phone: '+1 (555) 019-9999',
    role: 'ADMIN',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-cust-1',
    name: 'Alexander Vance',
    email: 'customer@eshop.com',
    passwordHash: bcrypt.hashSync('customer123', 10),
    phone: '+1 (555) 019-1234',
    role: 'CUSTOMER',
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

let cartsState: Record<string, CartItemState[]> = {
  'user-cust-1': [
    {
      id: 'cart-item-1',
      productId: 'prod-1',
      quantity: 1,
      product: INITIAL_PRODUCTS[0],
    },
  ],
};

let wishlistsState: Record<string, string[]> = {
  'user-cust-1': ['prod-2', 'prod-3'],
};

// --- Product Store APIs ---
export function getProducts(options?: {
  search?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStockOnly?: boolean;
  sortBy?: 'newest' | 'price-low' | 'price-high' | 'popularity' | 'rating';
  page?: number;
  limit?: number;
}) {
  let list = productsState.filter((p) => p.isActive);

  if (options?.search) {
    const q = options.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryName?.toLowerCase().includes(q) ||
        p.brandName?.toLowerCase().includes(q)
    );
  }

  if (options?.category && options.category !== 'all') {
    list = list.filter((p) => p.categoryId === options.category || p.slug === options.category);
  }

  if (options?.brand && options.brand !== 'all') {
    list = list.filter((p) => p.brandId === options.brand);
  }

  if (options?.minPrice !== undefined) {
    list = list.filter((p) => (p.discountPrice ?? p.price) >= (options.minPrice || 0));
  }

  if (options?.maxPrice !== undefined && options.maxPrice > 0) {
    list = list.filter((p) => (p.discountPrice ?? p.price) <= options.maxPrice!);
  }

  if (options?.minRating !== undefined && options.minRating > 0) {
    list = list.filter((p) => p.rating >= options.minRating!);
  }

  if (options?.inStockOnly) {
    list = list.filter((p) => p.stock > 0);
  }

  if (options?.sortBy) {
    switch (options.sortBy) {
      case 'price-low':
        list.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
        break;
      case 'price-high':
        list.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'newest':
      default:
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }
  }

  const total = list.length;
  const page = options?.page || 1;
  const limit = options?.limit || 12;
  const paginated = list.slice((page - 1) * limit, page * limit);

  return {
    products: paginated,
    total,
    page,
    totalPages: Math.ceil(total / limit) || 1,
  };
}

export function getProductBySlugOrId(idOrSlug: string): DemoProduct | null {
  return productsState.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null;
}

export function getFeaturedProducts(): DemoProduct[] {
  return productsState.filter((p) => p.isFeatured && p.isActive).slice(0, 8);
}

export function createProduct(data: Omit<DemoProduct, 'id' | 'createdAt' | 'rating' | 'reviewCount'>): DemoProduct {
  const newProduct: DemoProduct = {
    ...data,
    id: `prod-${Date.now()}`,
    rating: 5.0,
    reviewCount: 0,
    createdAt: new Date().toISOString(),
  };
  productsState.unshift(newProduct);
  return newProduct;
}

export function updateProduct(id: string, data: Partial<DemoProduct>): DemoProduct | null {
  const index = productsState.findIndex((p) => p.id === id);
  if (index === -1) return null;
  productsState[index] = { ...productsState[index], ...data };
  return productsState[index];
}

export function deleteProduct(id: string): boolean {
  const initialLength = productsState.length;
  productsState = productsState.filter((p) => p.id !== id);
  return productsState.length < initialLength;
}

// --- Category Store APIs ---
export function getCategories() {
  return categoriesState;
}

export function createCategory(name: string, description: string, image: string): DemoCategory {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const cat: DemoCategory = {
    id: `cat-${Date.now()}`,
    name,
    slug,
    description,
    image,
    active: true,
  };
  categoriesState.push(cat);
  return cat;
}

export function updateCategory(id: string, data: Partial<DemoCategory>): DemoCategory | null {
  const idx = categoriesState.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  categoriesState[idx] = { ...categoriesState[idx], ...data };
  return categoriesState[idx];
}

export function deleteCategory(id: string): boolean {
  categoriesState = categoriesState.filter((c) => c.id !== id);
  return true;
}

// --- Brand Store APIs ---
export function getBrands() {
  return brandsState;
}

// --- User Store APIs ---
export function findUserByEmail(email: string): UserState | null {
  return usersState.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function findUserById(id: string): UserState | null {
  return usersState.find((u) => u.id === id) || null;
}

export function registerUser(name: string, email: string, passwordHash: string, phone: string = ''): UserState {
  const newUser: UserState = {
    id: `user-${Date.now()}`,
    name,
    email,
    passwordHash,
    phone,
    role: 'CUSTOMER',
    isActive: true,
    createdAt: new Date().toISOString(),
  };
  usersState.push(newUser);
  return newUser;
}

export function getUsers(): UserState[] {
  return usersState;
}

export function updateUserRoleOrStatus(id: string, updates: { role?: 'ADMIN' | 'CUSTOMER'; isActive?: boolean }): UserState | null {
  const user = usersState.find((u) => u.id === id);
  if (!user) return null;
  if (updates.role) user.role = updates.role;
  if (updates.isActive !== undefined) user.isActive = updates.isActive;
  return user;
}

// --- Cart Store APIs ---
export function getCart(userId: string): CartItemState[] {
  return cartsState[userId] || [];
}

export function addToCart(userId: string, productId: string, quantity: number = 1): CartItemState[] {
  if (!cartsState[userId]) cartsState[userId] = [];
  const product = productsState.find((p) => p.id === productId);
  if (!product) return cartsState[userId];

  const existing = cartsState[userId].find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cartsState[userId].push({
      id: `cart-item-${Date.now()}`,
      productId,
      quantity,
      product,
    });
  }
  return cartsState[userId];
}

export function updateCartQuantity(userId: string, itemId: string, quantity: number): CartItemState[] {
  if (!cartsState[userId]) return [];
  if (quantity <= 0) {
    cartsState[userId] = cartsState[userId].filter((item) => item.id !== itemId && item.productId !== itemId);
  } else {
    const item = cartsState[userId].find((i) => i.id === itemId || i.productId === itemId);
    if (item) item.quantity = quantity;
  }
  return cartsState[userId];
}

export function removeFromCart(userId: string, itemId: string): CartItemState[] {
  if (!cartsState[userId]) return [];
  cartsState[userId] = cartsState[userId].filter((item) => item.id !== itemId && item.productId !== itemId);
  return cartsState[userId];
}

export function clearCart(userId: string) {
  cartsState[userId] = [];
}

// --- Wishlist Store APIs ---
export function getWishlist(userId: string): DemoProduct[] {
  const pIds = wishlistsState[userId] || [];
  return productsState.filter((p) => pIds.includes(p.id));
}

export function toggleWishlist(userId: string, productId: string): { isWishlisted: boolean; count: number } {
  if (!wishlistsState[userId]) wishlistsState[userId] = [];
  const idx = wishlistsState[userId].indexOf(productId);
  let isWishlisted = false;
  if (idx > -1) {
    wishlistsState[userId].splice(idx, 1);
  } else {
    wishlistsState[userId].push(productId);
    isWishlisted = true;
  }
  return { isWishlisted, count: wishlistsState[userId].length };
}

// --- Coupon Store APIs ---
export function getCoupons(): DemoCoupon[] {
  return couponsState;
}

export function validateCoupon(code: string, subtotal: number): { valid: boolean; coupon?: DemoCoupon; discount: number; message?: string } {
  const coupon = couponsState.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.active);
  if (!coupon) return { valid: false, discount: 0, message: 'Invalid or expired coupon code' };

  if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
    return { valid: false, discount: 0, message: `Minimum order amount for this coupon is $${coupon.minOrderAmount}` };
  }

  let discount = 0;
  if (coupon.discountType === 'PERCENTAGE') {
    discount = (subtotal * coupon.discountValue) / 100;
    if (coupon.maxDiscount && discount > coupon.maxDiscount) {
      discount = coupon.maxDiscount;
    }
  } else {
    discount = coupon.discountValue;
  }

  return { valid: true, coupon, discount: Math.min(discount, subtotal) };
}

export function createCoupon(coupon: Omit<DemoCoupon, 'id' | 'usageCount'>): DemoCoupon {
  const newCoupon: DemoCoupon = {
    ...coupon,
    id: `coup-${Date.now()}`,
    usageCount: 0,
  };
  couponsState.unshift(newCoupon);
  return newCoupon;
}

export function deleteCoupon(id: string): boolean {
  couponsState = couponsState.filter((c) => c.id !== id);
  return true;
}

// --- Order Store APIs ---
export function createOrder(data: {
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: { productId: string; productName: string; productImage: string; price: number; quantity: number }[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  totalAmount: number;
  paymentMethod: string;
  couponCode?: string;
}): DemoOrder {
  const orderNumber = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const newOrder: DemoOrder = {
    id: `ord-${Date.now()}`,
    orderNumber,
    userId: data.userId,
    customerName: data.customerName,
    customerEmail: data.customerEmail,
    customerPhone: data.customerPhone,
    shippingAddress: data.shippingAddress,
    status: 'PROCESSING',
    subtotal: data.subtotal,
    discount: data.discount,
    shippingFee: data.shippingFee,
    tax: data.tax,
    totalAmount: data.totalAmount,
    paymentStatus: 'PAID',
    createdAt: new Date().toISOString(),
    items: data.items.map((item, idx) => ({
      id: `ord-item-${Date.now()}-${idx}`,
      productId: item.productId,
      productName: item.productName,
      productImage: item.productImage,
      price: item.price,
      quantity: item.quantity,
      total: item.price * item.quantity,
    })),
  };

  // Reduce product inventory stock
  data.items.forEach((item) => {
    const product = productsState.find((p) => p.id === item.productId);
    if (product) {
      product.stock = Math.max(0, product.stock - item.quantity);
    }
  });

  // Clear user cart
  clearCart(data.userId);

  ordersState.unshift(newOrder);
  return newOrder;
}

export function getUserOrders(userId: string): DemoOrder[] {
  return ordersState.filter((o) => o.userId === userId || o.customerEmail === 'customer@eshop.com');
}

export function getOrderById(idOrNumber: string): DemoOrder | null {
  return ordersState.find((o) => o.id === idOrNumber || o.orderNumber === idOrNumber) || null;
}

export function getAllOrders(): DemoOrder[] {
  return ordersState;
}

export function updateOrderStatus(
  id: string,
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED'
): DemoOrder | null {
  const order = ordersState.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  return order;
}

// --- Review Store APIs ---
export function getProductReviews(productId: string): DemoReview[] {
  return reviewsState.filter((r) => r.productId === productId && r.isApproved);
}

export function getAllReviews(): DemoReview[] {
  return reviewsState;
}

export function addReview(productId: string, userId: string, userName: string, rating: number, comment: string): DemoReview {
  const newReview: DemoReview = {
    id: `rev-${Date.now()}`,
    productId,
    userId,
    userName,
    rating,
    comment,
    isApproved: true,
    createdAt: new Date().toISOString(),
  };
  reviewsState.unshift(newReview);

  // Update product average rating
  const product = productsState.find((p) => p.id === productId);
  if (product) {
    const prodRevs = reviewsState.filter((r) => r.productId === productId);
    const avg = prodRevs.reduce((acc, curr) => acc + curr.rating, 0) / prodRevs.length;
    product.rating = Math.round(avg * 10) / 10;
    product.reviewCount = prodRevs.length;
  }

  return newReview;
}

export function deleteReview(id: string): boolean {
  reviewsState = reviewsState.filter((r) => r.id !== id);
  return true;
}

// --- Admin Statistics APIs ---
export function getAdminDashboardStats() {
  const totalRevenue = ordersState
    .filter((o) => o.paymentStatus === 'PAID')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalOrders = ordersState.length;
  const totalCustomers = usersState.filter((u) => u.role === 'CUSTOMER').length;
  const totalProducts = productsState.length;
  const lowStockProducts = productsState.filter((p) => p.stock <= 5).length;
  const pendingOrders = ordersState.filter((o) => o.status === 'PENDING' || o.status === 'PROCESSING').length;

  const salesData = [
    { month: 'Jan', sales: 4200 },
    { month: 'Feb', sales: 5800 },
    { month: 'Mar', sales: 6400 },
    { month: 'Apr', sales: 8100 },
    { month: 'May', sales: 9500 },
    { month: 'Jun', sales: 11200 },
    { month: 'Jul', sales: 12800 },
    { month: 'Aug', sales: Math.round(totalRevenue) + 5000 },
  ];

  const topProducts = productsState.slice(0, 5).map((p) => ({
    name: p.name,
    sales: p.reviewCount * 4 + 10,
    revenue: (p.reviewCount * 4 + 10) * p.price,
  }));

  return {
    totalRevenue,
    totalOrders,
    totalCustomers,
    totalProducts,
    lowStockProducts,
    pendingOrders,
    salesData,
    topProducts,
  };
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // bcrypt hash for 'admin123' / 'customer123'
  phone: string;
  role: 'ADMIN' | 'CUSTOMER';
  isActive: boolean;
  createdAt: string;
}

export interface DemoCategory {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  active: boolean;
}

export interface DemoBrand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  active: boolean;
}

export interface DemoProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  sku: string;
  categoryId: string;
  brandId: string;
  categoryName?: string;
  brandName?: string;
  isFeatured: boolean;
  isActive: boolean;
  rating: number;
  reviewCount: number;
  specifications: Record<string, string>;
  images: { id: string; url: string; alt: string; sortOrder: number }[];
  createdAt: string;
}

export interface DemoReview {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
}

export interface DemoCoupon {
  id: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  minOrderAmount: number;
  maxDiscount?: number;
  expirationDate?: string;
  usageLimit?: number;
  usageCount: number;
  active: boolean;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  totalAmount: number;
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  stripePaymentIntentId?: string;
  createdAt: string;
  items: {
    id: string;
    productId: string;
    productName: string;
    productImage: string;
    price: number;
    quantity: number;
    total: number;
  }[];
}

// Pre-generated bcrypt hashes:
// admin123 -> $2a$10$vg/tDhhW6tJ/V1Sg1jZq2u1a052m3M1Z9V1x/1e4Rz.3M3a1.M5S6 (or generated live via bcryptjs)
export const INITIAL_CATEGORIES: DemoCategory[] = [
  {
    id: 'cat-1',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description: 'Latest audio gear, laptops, smart accessories, and cutting-edge gadgetry.',
    active: true,
  },
  {
    id: 'cat-2',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
    description: 'Designer apparel, premium outerwear, luxury footwear, and seasonal collections.',
    active: true,
  },
  {
    id: 'cat-3',
    name: 'Home & Living',
    slug: 'home-living',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    description: 'Ergonomic decor, minimalist furniture, intelligent lighting, and home accessories.',
    active: true,
  },
  {
    id: 'cat-4',
    name: 'Beauty & Wellness',
    slug: 'beauty',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    description: 'Organic skincare, luxury fragrances, and self-care technology.',
    active: true,
  },
  {
    id: 'cat-5',
    name: 'Sports & Outdoors',
    slug: 'sports',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80',
    description: 'High-performance athletic gear, outdoor equipment, and fitness wearables.',
    active: true,
  },
  {
    id: 'cat-6',
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description: 'Luxury chronographs, leather craft, eyewear, and travel gear.',
    active: true,
  },
];

export const INITIAL_BRANDS: DemoBrand[] = [
  { id: 'b-1', name: 'Aura Tech', slug: 'aura-tech', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80', active: true },
  { id: 'b-2', name: 'Luxe Wear', slug: 'luxe-wear', logo: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=200&q=80', active: true },
  { id: 'b-3', name: 'Nordic Craft', slug: 'nordic-craft', logo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=200&q=80', active: true },
  { id: 'b-4', name: 'Pulse Fit', slug: 'pulse-fit', logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=200&q=80', active: true },
];

export const INITIAL_PRODUCTS: DemoProduct[] = [
  {
    id: 'prod-1',
    name: 'Aura Studio Wireless Noise-Canceling Headphones',
    slug: 'aura-studio-wireless-headphones',
    description: 'Experience pure sonic immersion with custom 40mm beryllium drivers, active hybrid noise cancellation, 40-hour continuous playback, and ultra-plush memory foam earcups.',
    price: 349.99,
    discountPrice: 299.99,
    stock: 24,
    sku: 'AUDIO-AURA-01',
    categoryId: 'cat-1',
    brandId: 'b-1',
    categoryName: 'Electronics',
    brandName: 'Aura Tech',
    isFeatured: true,
    isActive: true,
    rating: 4.9,
    reviewCount: 42,
    specifications: {
      'Battery Life': '40 Hours with ANC',
      'Connectivity': 'Bluetooth 5.3, USB-C, 3.5mm Aux',
      'Driver Size': '40mm Beryllium',
      'Weight': '250g',
      'Warranty': '2 Years International',
    },
    images: [
      { id: 'img-1-1', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80', alt: 'Front view headphones', sortOrder: 0 },
      { id: 'img-1-2', url: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80', alt: 'Side view headphones', sortOrder: 1 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-2',
    name: 'Vortex Ultra Smartwatch Series 7',
    slug: 'vortex-ultra-smartwatch-series-7',
    description: 'Track health metrics with precision precision, standalone GPS, continuous ECG monitoring, Always-On Super AMOLED display, and titanium aerospace alloy chassis.',
    price: 499.00,
    discountPrice: 429.00,
    stock: 18,
    sku: 'WATCH-VORTEX-07',
    categoryId: 'cat-1',
    brandId: 'b-1',
    categoryName: 'Electronics',
    brandName: 'Aura Tech',
    isFeatured: true,
    isActive: true,
    rating: 4.8,
    reviewCount: 35,
    specifications: {
      'Display': '1.92" Super AMOLED Always-On',
      'Water Resistance': '50 Meters (5 ATM)',
      'Sensors': 'ECG, SpO2, Heart Rate, Gyroscope, GPS',
      'Chassis': 'Aerospace Grade Titanium',
    },
    images: [
      { id: 'img-2-1', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', alt: 'Smartwatch close up', sortOrder: 0 },
      { id: 'img-2-2', url: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80', alt: 'Smartwatch on wrist', sortOrder: 1 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-3',
    name: 'Minimalist Italian Leather Executive Tote',
    slug: 'minimalist-italian-leather-tote',
    description: 'Handcrafted from full-grain Tuscan calfskin leather. Designed with dedicated padded 16-inch laptop compartment, magnetic brass enclosures, and water-resistant suede interior.',
    price: 280.00,
    discountPrice: 240.00,
    stock: 12,
    sku: 'LUGG-TOTE-IT01',
    categoryId: 'cat-2',
    brandId: 'b-2',
    categoryName: 'Fashion',
    brandName: 'Luxe Wear',
    isFeatured: true,
    isActive: true,
    rating: 4.95,
    reviewCount: 29,
    specifications: {
      'Material': 'Full-Grain Tuscan Calfskin',
      'Capacity': '18 Liters',
      'Laptop Sleeve': 'Fits up to 16" MacBook Pro',
      'Origin': 'Florence, Italy',
    },
    images: [
      { id: 'img-3-1', url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80', alt: 'Leather tote bag', sortOrder: 0 },
      { id: 'img-3-2', url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80', alt: 'Leather texture detail', sortOrder: 1 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-4',
    name: 'Ergonomic Velvet Accent Armchair',
    slug: 'ergonomic-velvet-accent-armchair',
    description: 'Mid-century modern design featuring stain-resistant royal navy velvet upholstery, solid walnut wooden legs, high-resilience foam core, and lumbar support profile.',
    price: 650.00,
    discountPrice: 580.00,
    stock: 8,
    sku: 'FURN-ARMCHAIR-01',
    categoryId: 'cat-3',
    brandId: 'b-3',
    categoryName: 'Home & Living',
    brandName: 'Nordic Craft',
    isFeatured: false,
    isActive: true,
    rating: 4.7,
    reviewCount: 19,
    specifications: {
      'Frame': 'Solid American Walnut',
      'Fabric': 'Stain-resistant Performance Velvet',
      'Weight Limit': '350 lbs',
      'Dimensions': '32"W x 34"D x 36"H',
    },
    images: [
      { id: 'img-4-1', url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80', alt: 'Velvet Armchair in living room', sortOrder: 0 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-5',
    name: 'Botanical Hydrating Serum & Night Oil Set',
    slug: 'botanical-hydrating-serum-night-oil',
    description: 'Clinical grade hyaluronic acid combined with cold-pressed rosehip seed oil and squalane to deeply restore skin barrier overnight.',
    price: 89.00,
    discountPrice: 75.00,
    stock: 50,
    sku: 'BEAUTY-BOT-01',
    categoryId: 'cat-4',
    brandId: 'b-2',
    categoryName: 'Beauty & Wellness',
    brandName: 'Luxe Wear',
    isFeatured: true,
    isActive: true,
    rating: 4.9,
    reviewCount: 56,
    specifications: {
      'Volume': '50ml Serum + 30ml Night Oil',
      'Skin Type': 'All Skin Types (Sensitive Friendly)',
      'Certifications': '100% Organic, Cruelty-Free, Vegan',
    },
    images: [
      { id: 'img-5-1', url: 'https://images.unsplash.com/photo-1608248597261-833258657b45?auto=format&fit=crop&w=800&q=80', alt: 'Skincare serum bottles', sortOrder: 0 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-6',
    name: 'Pro Performance Trail Running Shoes',
    slug: 'pro-performance-trail-running-shoes',
    description: 'Engineered Vibram Megagrip lugged outsoles, carbon fiber plate propulsion matrix, breathable mesh upper, and quick-lace lock system.',
    price: 185.00,
    discountPrice: 155.00,
    stock: 30,
    sku: 'FOOT-TRAIL-PRO',
    categoryId: 'cat-5',
    brandId: 'b-4',
    categoryName: 'Sports & Outdoors',
    brandName: 'Pulse Fit',
    isFeatured: true,
    isActive: true,
    rating: 4.85,
    reviewCount: 38,
    specifications: {
      'Outsole': 'Vibram Megagrip 5mm Lugs',
      'Drop': '6mm',
      'Upper': 'Ripstop Jacquard Mesh',
      'Weight': '290g per shoe',
    },
    images: [
      { id: 'img-6-1', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', alt: 'Red performance running shoe', sortOrder: 0 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-7',
    name: 'Chronograph Automatic Mechanical Watch',
    slug: 'chronograph-automatic-mechanical-watch',
    description: 'Swiss precision 28-jewel automatic movement, double-domed sapphire crystal with anti-reflective coating, 100m water resistance, and alligator leather strap.',
    price: 1200.00,
    discountPrice: 999.00,
    stock: 5,
    sku: 'WATCH-CHRONO-SWISS',
    categoryId: 'cat-6',
    brandId: 'b-2',
    categoryName: 'Accessories',
    brandName: 'Luxe Wear',
    isFeatured: true,
    isActive: true,
    rating: 5.0,
    reviewCount: 14,
    specifications: {
      'Movement': 'Swiss Calibre ETA 7750 Automatic',
      'Power Reserve': '48 Hours',
      'Case Material': '316L Stainless Steel',
      'Crystal': 'Anti-Reflective Sapphire',
    },
    images: [
      { id: 'img-7-1', url: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80', alt: 'Mechanical chronograph watch', sortOrder: 0 },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod-8',
    name: 'Ceramic Pour-Over Coffee Maker & Gooseneck Kettle',
    slug: 'ceramic-pour-over-coffee-maker-kettle',
    description: 'Handmade matte black ceramic dripper with precision flow temperature-controlled stainless steel electric gooseneck kettle.',
    price: 145.00,
    discountPrice: 125.00,
    stock: 22,
    sku: 'KITCHEN-COFFEE-SET',
    categoryId: 'cat-3',
    brandId: 'b-3',
    categoryName: 'Home & Living',
    brandName: 'Nordic Craft',
    isFeatured: false,
    isActive: true,
    rating: 4.8,
    reviewCount: 21,
    specifications: {
      'Capacity': '1.0 Liter Kettle, 600ml Server',
      'Kettle Power': '1200W Rapid Heating',
      'Material': 'Matte Ceramic & Food-Grade 304 Stainless Steel',
    },
    images: [
      { id: 'img-8-1', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80', alt: 'Coffee pour over set', sortOrder: 0 },
    ],
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_COUPONS: DemoCoupon[] = [
  {
    id: 'coup-1',
    code: 'WELCOME10',
    discountType: 'PERCENTAGE',
    discountValue: 10,
    minOrderAmount: 50,
    maxDiscount: 50,
    usageLimit: 500,
    usageCount: 42,
    active: true,
  },
  {
    id: 'coup-2',
    code: 'SUMMER20',
    discountType: 'PERCENTAGE',
    discountValue: 20,
    minOrderAmount: 100,
    maxDiscount: 100,
    usageLimit: 200,
    usageCount: 88,
    active: true,
  },
  {
    id: 'coup-3',
    code: 'FLAT50',
    discountType: 'FIXED',
    discountValue: 50,
    minOrderAmount: 300,
    usageLimit: 100,
    usageCount: 15,
    active: true,
  },
];

export const INITIAL_REVIEWS: DemoReview[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userId: 'user-cust-1',
    userName: 'Alexander Vance',
    rating: 5,
    comment: 'The active noise cancellation is remarkable! Sound clarity is studio grade and battery life easily lasts my entire workday.',
    isApproved: true,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    userId: 'user-cust-2',
    userName: 'Sophia Martinez',
    rating: 5,
    comment: 'Exceeded my expectations! Super comfy memory foam ear cushions and premium finish.',
    isApproved: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'rev-3',
    productId: 'prod-3',
    userId: 'user-cust-1',
    userName: 'Alexander Vance',
    rating: 5,
    comment: 'Gorgeous Italian leather scent and perfect size for my 16" laptop plus water bottle.',
    isApproved: true,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];

export const INITIAL_ORDERS: DemoOrder[] = [
  {
    id: 'ord-1001',
    orderNumber: 'ORD-2026-1001',
    userId: 'user-cust-1',
    customerName: 'Alexander Vance',
    customerEmail: 'customer@eshop.com',
    customerPhone: '+1 555-0192',
    shippingAddress: '742 Evergreen Terrace, Springfield, OR 97477, United States',
    status: 'DELIVERED',
    subtotal: 349.99,
    discount: 35.00,
    shippingFee: 0,
    tax: 25.20,
    totalAmount: 340.19,
    paymentStatus: 'PAID',
    stripePaymentIntentId: 'pi_3M92839218201',
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    items: [
      {
        id: 'ord-item-1',
        productId: 'prod-1',
        productName: 'Aura Studio Wireless Noise-Canceling Headphones',
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        price: 349.99,
        quantity: 1,
        total: 349.99,
      },
    ],
  },
  {
    id: 'ord-1002',
    orderNumber: 'ORD-2026-1002',
    userId: 'user-cust-1',
    customerName: 'Alexander Vance',
    customerEmail: 'customer@eshop.com',
    customerPhone: '+1 555-0192',
    shippingAddress: '742 Evergreen Terrace, Springfield, OR 97477, United States',
    status: 'SHIPPED',
    subtotal: 280.00,
    discount: 28.00,
    shippingFee: 15.00,
    tax: 20.16,
    totalAmount: 287.16,
    paymentStatus: 'PAID',
    stripePaymentIntentId: 'pi_3M92839218202',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    items: [
      {
        id: 'ord-item-2',
        productId: 'prod-3',
        productName: 'Minimalist Italian Leather Executive Tote',
        productImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
        price: 280.00,
        quantity: 1,
        total: 280.00,
      },
    ],
  },
];

import Stripe from 'stripe';

const stripeSecret = process.env.STRIPE_SECRET_KEY || 'sk_test_mock_key';

export const stripe = new Stripe(stripeSecret, {
  apiVersion: '2025-02-24.acacia' as any,
});

export const STRIPE_PUBLISHABLE_KEY = process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_mock_key';

export async function createStripeCheckoutSession(order: {
  id: string;
  orderNumber: string;
  totalAmount: number;
  customerEmail: string;
  items: { productName: string; price: number; quantity: number; productImage?: string }[];
}) {
  try {
    if (stripeSecret && !stripeSecret.includes('mock')) {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: order.items.map((item) => ({
          price_data: {
            currency: 'usd',
            product_data: {
              name: item.productName,
              images: item.productImage ? [item.productImage] : [],
            },
            unit_amount: Math.round(item.price * 100),
          },
          quantity: item.quantity,
        })),
        mode: 'payment',
        customer_email: order.customerEmail,
        success_url: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/order-confirmation/${order.id}?session_id={CHECKOUT_SESSION_ID}&success=true`,
        cancel_url: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/checkout?canceled=true`,
        metadata: {
          orderId: order.id,
          orderNumber: order.orderNumber,
        },
      });
      return { url: session.url, id: session.id, isMock: false };
    }
  } catch (error) {
    console.warn('Stripe checkout error or mock mode:', error);
  }

  // Mock Fallback Checkout URL for seamless offline local test
  return {
    url: `/order-confirmation/${order.id}?success=true&mock=true`,
    id: `cs_mock_${Date.now()}`,
    isMock: true,
  };
}

import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'AURA | Premium Modern Commercial E-Commerce Platform',
  description: 'Shop luxury electronics, designer fashion, home decor, and high-performance accessories with instant checkout and Stripe security.',
  keywords: ['e-commerce', 'online store', 'electronics', 'fashion', 'luxury accessories', 'stripe checkout'],
  openGraph: {
    title: 'AURA Commercial E-Commerce Platform',
    description: 'Experience premium online shopping with real-time order tracking and secure payments.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
        <Toaster position="top-right" theme="dark" richColors />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

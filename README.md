# 🛒 AURA - Modern Full-Stack E-Commerce Platform

![Next.js](https://img.shields.io/badge/Next.js-16.3.1-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)
![Stripe](https://img.shields.io/badge/Stripe-Payment-6772E5?style=for-the-badge&logo=stripe)

A state-of-the-art, feature-rich commercial online store built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma ORM**, **JWT Authentication**, and **Stripe Integration**.

This project was developed by **Mahidul Ahasan** as part of an **Internship at Codec Technology**.

---

## 🌟 Key Features

### 🛍️ Storefront & Customer Experience
- **Interactive Product Catalog**: Grid view, search, category filter, price range, and sorting.
- **Product Details & Reviews**: Ratings, customer feedback, and interactive review submission.
- **Shopping Cart & Wishlist**: Real-time management with global state.
- **Coupon System**: Dynamic coupon code validation and discount application.
- **Checkout & Payments**: Integrated payment session flow with Stripe.
- **Order Management**: Detailed order confirmation and tracking status.

### 🛡️ Admin Management Portal
- **Analytics Dashboard**: Overview of revenue, total orders, customers, and interactive chart visualizations.
- **Product & Category CRUD**: Manage product details, inventory stock, images, and categories.
- **Order Processing**: View, update order statuses, and track fulfillment.
- **Customer & Review Moderation**: Track registered users and moderate customer reviews.
- **Coupon Management**: Create and configure custom discount codes.

---

## 🔑 Quick Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Customer** | `customer@eshop.com` | `customer123` |
| **Admin** | `admin@eshop.com` | `admin123` |

---

## 🛠️ Tech Stack & Dependencies

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide React Icons, Recharts, Sonner (Toasts)
- **Backend & Database**: Next.js API Routes, Prisma ORM, MySQL database
- **Security & Auth**: JWT (JSON Web Tokens), Bcryptjs Password Hashing
- **Payments**: Stripe API & `@stripe/stripe-js`

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/ProgrammingWithMahidul/E-commerce.git
cd E-commerce
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables Setup
Create a `.env` file in the root directory (refer to `.env.example`):
```env
DATABASE_URL="mysql://root:password@localhost:3306/ecommerce"
JWT_SECRET="your-super-secure-jwt-secret-key"
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
STRIPE_WEBHOOK_SECRET="whsec_your_stripe_webhook_secret"
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

### 4. Database Migration & Setup
```bash
npx prisma db push
```

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
- **Storefront**: [http://localhost:3000](http://localhost:3000)
- **Admin Portal**: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## 👨‍💻 Developer & Internship Details

This project is developed for an Internship program at **Codec Technology**.

- **Developer**: **MAHIDUL AHASAN**
- **Company**: **Codec Technology**
- **Company Website**: [https://codectechnologies.in/](https://codectechnologies.in/)

### 📫 Connect with Me:

<p align="left">
    <a href="https://www.linkedin.com/in/mahidul-ahasan-b8b9a1377/" target="_blank"><img
            src="https://img.shields.io/badge/LinkedIn-%230077B5?style=for-the-badge&logo=linkedin" alt="LinkedIn"></a>
    <a href="https://www.facebook.com/mahidul.ahasan.7" target="_blank"><img
            src="https://img.shields.io/badge/Facebook-%231877F2?style=for-the-badge&logoColor=white&logo=facebook"
            alt="Facebook"></a>
    <a href="https://www.instagram.com/ahasanmahidul/" target="_blank"><img
            src="https://img.shields.io/badge/Instagram-%23E4405F?style=for-the-badge&logoColor=white&logo=instagram"
            alt="Instagram"></a>
</p>

---

## 📄 License

This repository is maintained for educational and internship demonstration purposes.

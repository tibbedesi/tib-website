# Tibb e Desi - Storefront Website

E-commerce website for **Tibb e Desi** (Dawakhana Ayurvedic Medicines). Built with Next.js (App Router), Tailwind CSS, Zustand, and Supabase.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and add your Supabase credentials:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-id>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Never put real keys in this file or any other committed file. The service role key bypasses all database security rules.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## 🗄️ Database
SQL migrations and seeds are located in `supabase/schema.sql`.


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
NEXT_PUBLIC_SUPABASE_URL=https://dowdcthjvcwopafklvee.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvd2RjdGhqdmN3b3BhZmtsdmVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMxOTE0MzEsImV4cCI6MjEwODc2NzQzMX0.b4HPFo3gwvf-KqDsNeT3jHcXtawIrqe2jyB_L0uiz_E
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvd2RjdGhqdmN3b3BhZmtsdmVlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MzE5MTQzMSwiZXhwIjoyMTA4NzY3NDMxfQ.ccTOIqBTG8NY2aHWNJqIOMKqIm4YF6ipcF_RFXsiCz8
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## 🗄️ Database
SQL migrations and seeds are located in `supabase/schema.sql`.


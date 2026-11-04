import { createClient } from '@supabase/supabase-js';
import { Product, products as staticProducts } from '@/data/products';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dowdcthjvcwopafklvee.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Browser/Client Supabase instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side Admin client using service_role key
export const getServiceSupabase = () => {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not defined in environment variables');
  }
  return createClient(supabaseUrl, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

// Database row interface matching PostgreSQL public.products
export interface DbProduct {
  id: string;
  name: string;
  urdu_name: string | null;
  tagline: string | null;
  description: string | null;
  benefits: string[] | null;
  ingredients: string[] | null;
  how_to_use: string | null;
  price: number;
  original_price: number;
  image: string | null;
  card_bg: string | null;
  accent_color: string | null;
  stock_quantity?: number;
  is_active?: boolean;
}

// Convert database snake_case row to frontend Product interface
export function mapDbProductToProduct(row: DbProduct): Product {
  return {
    id: row.id,
    name: row.name,
    urduName: row.urdu_name || '',
    tagline: row.tagline || '',
    description: row.description || '',
    benefits: Array.isArray(row.benefits) ? row.benefits : [],
    ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
    howToUse: row.how_to_use || '',
    price: Number(row.price),
    originalPrice: Number(row.original_price),
    image: row.image || '',
    cardBg: row.card_bg || '#FFFFFF',
    accentColor: row.accent_color || '#111111',
  };
}

// Helper to fetch all active products from Supabase with fallback to static data
export async function getProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('price', { ascending: true });

    if (error || !data || data.length === 0) {
      return staticProducts;
    }

    return data.map(mapDbProductToProduct);
  } catch {
    return staticProducts;
  }
}

// Helper to fetch a single product by ID
export async function getProductById(id: string): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) {
      return staticProducts.find((p) => p.id === id) || null;
    }

    return mapDbProductToProduct(data);
  } catch {
    return staticProducts.find((p) => p.id === id) || null;
  }
}

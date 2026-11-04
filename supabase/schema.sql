-- ==============================================================================
-- TIBB E DESI (DAWAKHANA) - COMPLETE SUPABASE DATABASE SETUP & DATA MIGRATION
-- Project ID: dowdcthjvcwopafklvee
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. UPDATED_AT TRIGGER FUNCTION
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- 3. PRODUCTS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    urdu_name TEXT,
    tagline TEXT,
    description TEXT,
    benefits JSONB DEFAULT '[]'::jsonb,
    ingredients JSONB DEFAULT '[]'::jsonb,
    how_to_use TEXT,
    price NUMERIC(10, 2) NOT NULL DEFAULT 0,
    original_price NUMERIC(10, 2) NOT NULL DEFAULT 0,
    image TEXT,
    card_bg TEXT DEFAULT '#FFFFFF',
    accent_color TEXT DEFAULT '#111111',
    stock_quantity INTEGER DEFAULT 100,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Trigger for products updated_at
DROP TRIGGER IF EXISTS trigger_products_updated_at ON public.products;
CREATE TRIGGER trigger_products_updated_at
    BEFORE UPDATE ON public.products
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Products Policies: Public can read active products, service_role has full access
DROP POLICY IF EXISTS "Public can view active products" ON public.products;
CREATE POLICY "Public can view active products" 
    ON public.products 
    FOR SELECT 
    USING (is_active = true);

DROP POLICY IF EXISTS "Service role has full access to products" ON public.products;
CREATE POLICY "Service role has full access to products" 
    ON public.products 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- Convenient view matching exact frontend camelCase interface
CREATE OR REPLACE VIEW public.products_view AS
SELECT
    id,
    name,
    urdu_name AS "urduName",
    tagline,
    description,
    benefits,
    ingredients,
    how_to_use AS "howToUse",
    price,
    original_price AS "originalPrice",
    image,
    card_bg AS "cardBg",
    accent_color AS "accentColor",
    stock_quantity AS "stockQuantity",
    is_active AS "isActive",
    created_at AS "createdAt",
    updated_at AS "updatedAt"
FROM public.products;

-- ==============================================================================
-- 4. JOURNAL POSTS (BLOG ARTICLES) TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.journal_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    tag TEXT NOT NULL,
    excerpt TEXT,
    content TEXT,
    image TEXT,
    bg_color TEXT DEFAULT '#F5F5F5',
    published_date TEXT,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Trigger for journal_posts updated_at
DROP TRIGGER IF EXISTS trigger_journal_posts_updated_at ON public.journal_posts;
CREATE TRIGGER trigger_journal_posts_updated_at
    BEFORE UPDATE ON public.journal_posts
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Enable RLS
ALTER TABLE public.journal_posts ENABLE ROW LEVEL SECURITY;

-- Journal Policies
DROP POLICY IF EXISTS "Public can view published journal posts" ON public.journal_posts;
CREATE POLICY "Public can view published journal posts" 
    ON public.journal_posts 
    FOR SELECT 
    USING (is_published = true);

DROP POLICY IF EXISTS "Service role has full access to journal posts" ON public.journal_posts;
CREATE POLICY "Service role has full access to journal posts" 
    ON public.journal_posts 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- ==============================================================================
-- 5. CONTACT MESSAGES TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread',
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Contact Messages Policies: Public can insert messages, service_role can view/update
DROP POLICY IF EXISTS "Public can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit contact messages" 
    ON public.contact_messages 
    FOR INSERT 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Service role has full access to contact messages" ON public.contact_messages;
CREATE POLICY "Service role has full access to contact messages" 
    ON public.contact_messages 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- ==============================================================================
-- 6. NEWSLETTER SUBSCRIBERS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Newsletter Policies: Public can subscribe, service_role can manage
DROP POLICY IF EXISTS "Public can subscribe to newsletter" ON public.newsletter_subscribers;
CREATE POLICY "Public can subscribe to newsletter" 
    ON public.newsletter_subscribers 
    FOR INSERT 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Service role has full access to newsletter subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Service role has full access to newsletter subscribers" 
    ON public.newsletter_subscribers 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- ==============================================================================
-- 7. ORDERS & ORDER ITEMS TABLES (E-COMMERCE CHECKOUT)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT UNIQUE DEFAULT 'TIBB-' || UPPER(SUBSTRING(gen_random_uuid()::text, 1, 8)),
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    shipping_address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT,
    postal_code TEXT,
    total_amount NUMERIC(10, 2) NOT NULL,
    payment_method TEXT DEFAULT 'COD',
    payment_status TEXT DEFAULT 'pending',
    order_status TEXT DEFAULT 'processing',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id TEXT REFERENCES public.products(id) ON DELETE SET NULL,
    product_name TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(10, 2) NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Trigger for orders updated_at
DROP TRIGGER IF EXISTS trigger_orders_updated_at ON public.orders;
CREATE TRIGGER trigger_orders_updated_at
    BEFORE UPDATE ON public.orders
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Enable RLS
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Orders Policies: Anyone can place an order, service_role can manage
DROP POLICY IF EXISTS "Public can create orders" ON public.orders;
CREATE POLICY "Public can create orders" 
    ON public.orders 
    FOR INSERT 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Service role has full access to orders" ON public.orders;
CREATE POLICY "Service role has full access to orders" 
    ON public.orders 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Public can insert order items" ON public.order_items;
CREATE POLICY "Public can insert order items" 
    ON public.order_items 
    FOR INSERT 
    WITH CHECK (true);

DROP POLICY IF EXISTS "Service role has full access to order items" ON public.order_items;
CREATE POLICY "Service role has full access to order items" 
    ON public.order_items 
    FOR ALL 
    TO service_role 
    USING (true) 
    WITH CHECK (true);

-- ==============================================================================
-- 8. DATA TRANSFER: PRODUCTS (UPSERT)
-- ==============================================================================
INSERT INTO public.products (
    id,
    name,
    urdu_name,
    tagline,
    description,
    benefits,
    ingredients,
    how_to_use,
    price,
    original_price,
    image,
    card_bg,
    accent_color,
    stock_quantity,
    is_active
) VALUES 
(
    'jigar-gold',
    'Jigar Gold',
    'جگر گولڈ',
    'Liver Detox & Digestive Wellness',
    'A powerful Ayurvedic liver support formula made with Kutki, Bhumiamalaki and pure Haldi. Cleanses the liver, improves digestion, and restores natural energy from within.',
    '["Deep liver cleansing & detox", "Improves digestion & reduces bloating", "Boosts natural energy levels", "Supports healthy bile production", "Protects liver from daily toxins"]'::jsonb,
    '["Kutki", "Bhumiamalaki", "Pure Haldi (Turmeric)", "Punarnava", "Makoy"]'::jsonb,
    'Take 2 drops in warm water every morning on an empty stomach. Continue for 30 days for best results.',
    999,
    1499,
    '/images/jigar_gold.jpg',
    '#E8F5E9',
    '#2E7D32',
    150,
    true
),
(
    'mard-e-kamil',
    'Mard e Kamil',
    'مرد کامل',
    'Men''s Vitality & Sexual Wellness',
    'A royal Ayurvedic formula trusted for generations. Ashwagandha, pure Shilajit and Safed Musli work together to restore mardana taqat, boost stamina, and bring back real confidence.',
    '["Long-lasting strength & stamina", "Improves hardness & performance", "Reduces stress & mental fatigue", "Boosts testosterone naturally", "Improves overall vitality & mood"]'::jsonb,
    '["Ashwagandha Root Extract", "Pure Himalayan Shilajit", "Safed Musli", "Kesar (Saffron)", "Akarkara"]'::jsonb,
    'Take 2 capsules with warm milk at bedtime. Use consistently for 60 days for best results.',
    1599,
    2299,
    '/images/mard_e_kamil.jpg',
    '#FFF3E0',
    '#E65100',
    120,
    true
),
(
    'madhumehari',
    'Madhumehari',
    'مدھومیہاری',
    'Blood Sugar Support Formula',
    'An authentic Ayurvedic blend to naturally support healthy blood sugar levels. Karela, Methi and Jamun seed powder work synergistically for balanced glucose management.',
    '["Supports healthy blood sugar levels", "Reduces sugar cravings naturally", "Improves insulin sensitivity", "Supports weight management", "Boosts energy without sugar spikes"]'::jsonb,
    '["Karela (Bitter Gourd) Extract", "Methi Dana (Fenugreek)", "Jamun Seed Powder", "Gudmar", "Vijaysar"]'::jsonb,
    'Take 1 capsule twice daily before meals with water. Complement with a balanced diet.',
    1199,
    1799,
    '/images/madhumehari.jpg',
    '#E3F2FD',
    '#1565C0',
    200,
    true
),
(
    'nari-amrit',
    'Nari Amrit',
    'ناری امرت',
    'Women''s Hormonal & Reproductive Health',
    'Complete Ayurvedic tonic formulated for women. Enriched with Shatavari, Ashoka and Lodhra to regulate cycles, relieve cramps, and support hormonal balance.',
    '["Balances hormonal fluctuations", "Regulates menstrual cycles", "Relieves cramps & PMS discomfort", "Nourishes skin & hair health", "Enhances stamina & daily vitality"]'::jsonb,
    '["Shatavari", "Ashoka Bark", "Lodhra", "Dashamool", "Ghritkumari (Aloe Vera)"]'::jsonb,
    'Take 2 teaspoons (10ml) twice daily with equal quantity of water after meals.',
    899,
    1299,
    '/images/nari_amrit.jpg',
    '#FCE4EC',
    '#C2185B',
    100,
    true
),
(
    'shahi-josh',
    'Shahi Josh',
    'شاہی جوش',
    'Royal Stamina & Energy Booster',
    'A legendary Mughlai herbal formula infused with Gold Bhasma, Salab Misri, and Kesar for supreme physical vigor, endurance, and performance.',
    '["Extreme physical stamina & endurance", "Rapid recovery from fatigue", "Enhanced vigor and drive", "Supports muscle tone & strength", "Pure herbal formulation"]'::jsonb,
    '["Swarna Bhasma (Gold Bhasma)", "Salab Misri", "Kesar (Pure Saffron)", "Gokshura", "Kaunch Beej"]'::jsonb,
    'Take 1 capsule every night with sweetened warm milk.',
    1899,
    2799,
    '/images/shahi_josh.jpg',
    '#FFF8E1',
    '#F57F17',
    80,
    true
),
(
    'ojas-churna',
    'Ojas Churna',
    'اوجس چورن',
    'Immunity & Deep Rejuvenation',
    'A fine Rasayana powder crafted with Amla, Giloy, and Tulsi to build Ojas (vital life force), strengthen the immune system, and promote longevity.',
    '["Builds inner vitality (Ojas)", "Strengthens immunity against seasonal illnesses", "Promotes cellular longevity", "Aids digestion and nutrient absorption", "Reduces oxidative stress"]'::jsonb,
    '["Amalaki (Indian Gooseberry)", "Guduchi (Giloy)", "Tulsi Extract", "Yashtimadhu (Licorice)", "Pippali"]'::jsonb,
    'Take 1 teaspoon (3g) with warm water or honey twice daily.',
    699,
    999,
    '/images/ojas_churna.jpg',
    '#E0F2F1',
    '#00796B',
    150,
    true
),
(
    'mardana-taqat',
    'Mardana Taqat Prash',
    'مردانہ طاقت',
    'Traditional Herbal Vitality Paste',
    'Time-tested Unani and Ayurvedic prash enriched with dried fruits, herbs, and natural extracts for holistic male vitality and sustained power.',
    '["Traditional Unani herbal power formula", "Improves blood circulation and nerve strength", "Enhances stamina and vigor", "Combats weakness and lethargy", "Natural aphrodisiac blend"]'::jsonb,
    '["Pure Shilajit", "Majeeth", "Maghz Badam (Almond Extract)", "Maghz Akhrot (Walnut Extract)", "Zafran"]'::jsonb,
    'Take 1 spoonful (5g) every night with 250ml warm milk.',
    1499,
    2199,
    '/images/mardana_taqat.jpg',
    '#FBE9E7',
    '#D84315',
    90,
    true
)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    urdu_name = EXCLUDED.urdu_name,
    tagline = EXCLUDED.tagline,
    description = EXCLUDED.description,
    benefits = EXCLUDED.benefits,
    ingredients = EXCLUDED.ingredients,
    how_to_use = EXCLUDED.how_to_use,
    price = EXCLUDED.price,
    original_price = EXCLUDED.original_price,
    image = EXCLUDED.image,
    card_bg = EXCLUDED.card_bg,
    accent_color = EXCLUDED.accent_color,
    stock_quantity = EXCLUDED.stock_quantity,
    is_active = EXCLUDED.is_active,
    updated_at = timezone('utc'::text, now());

-- ==============================================================================
-- 9. DATA TRANSFER: JOURNAL POSTS (UPSERT)
-- ==============================================================================
INSERT INTO public.journal_posts (
    slug,
    title,
    tag,
    excerpt,
    content,
    image,
    bg_color,
    published_date,
    is_published
) VALUES 
(
    'jigar-ki-safai-kyon-zaruri-hai',
    'Jigar ki safai kyon zaruri hai? Kutki aur Haldi ka raaz',
    'Liver Health',
    'Discover why liver detoxification is the foundation of Ayurvedic health. Learn how ancient herbs like Kutki and Haldi work together to restore energy levels and digestion naturally.',
    'Ayurveda considers the liver (Yakrit) as the primary seat of fire and metabolism (Pitta dosha). When daily toxins accumulate, it leads to fatigue, bloating, and dull skin. Classical herbs like Kutki and Haldi flush out accumulated impurities, tone bile secretion, and revitalize your digestive system.',
    '/images/jigar_gold.jpg',
    '#E8F5E9',
    'Aug 20, 2025',
    true
),
(
    'mardana-taqat-ashwagandha-vs-shilajit',
    'Mardana taqat: Ashwagandha vs Shilajit — kaunsa behtar hai?',
    'Men''s Wellness',
    'Both Ashwagandha and Shilajit are legendary in Ayurveda, but which one should you choose for vitality? A deep dive into their distinct benefits and why combining them works best.',
    'Ashwagandha is a renowned adaptogen that calms mental stress and cortisol while fueling physical stamina. Shilajit, harvested from the high Himalayas, supplies 84+ ionic trace minerals and fulvic acid for ATP cellular energy. When taken in synergy, they provide comprehensive male rejuvenation.',
    '/images/mard_e_kamil.jpg',
    '#FFF3E0',
    'Jul 15, 2025',
    true
),
(
    'blood-sugar-control-karela-methi',
    'Blood sugar control karein — Karela aur Methi ka sahi tarika',
    'Sugar Management',
    'Managing blood sugar spikes doesn''t have to be complicated. Learn the traditional methods of preparing and consuming Karela and Methi for optimal glucose balance.',
    'Karela contains natural compounds that act like insulin in facilitating cellular glucose uptake. Methi dana provides concentrated soluble mucilaginous fiber that moderates carbohydrate breakdown. This dual action helps keep blood sugar steady throughout the day.',
    '/images/madhumehari.jpg',
    '#E3F2FD',
    'Jun 10, 2025',
    true
),
(
    'ayurvedic-supplements-kab-lene-chahiye',
    'Ayurvedic supplements kab lene chahiye? Subah ya raat?',
    'Ayurveda Basics',
    'Timing is everything in Ayurveda. From liver detox on an empty stomach to calming herbs before bed, here is your definitive guide to supplement timing.',
    'In Ayurvedic pharmacology (Bhaishajya Kalpana), timing (Kaala) dramatically affects efficacy. Cleansing drops like Jigar Gold yield maximum results when consumed on an empty stomach in the morning. Rejuvenating vitality capsules should be consumed with warm milk before sleep for deep nighttime assimilation.',
    '/images/jigar_gold.jpg',
    '#F5F5F5',
    'May 22, 2025',
    true
)
ON CONFLICT (slug) DO UPDATE SET
    title = EXCLUDED.title,
    tag = EXCLUDED.tag,
    excerpt = EXCLUDED.excerpt,
    content = EXCLUDED.content,
    image = EXCLUDED.image,
    bg_color = EXCLUDED.bg_color,
    published_date = EXCLUDED.published_date,
    is_published = EXCLUDED.is_published,
    updated_at = timezone('utc'::text, now());


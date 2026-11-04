'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { products, Product } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { supabase } from '@/lib/supabase';
import {
  ArrowRight,
  Leaf,
  History,
  FlaskConical,
  Truck,
  Check,
  Star,
  ShieldCheck,
  Sparkles,
  Phone,
  Plus,
} from 'lucide-react';

/* ─── Hero Slider Component ─── */
function HeroSlider() {
  const [active, setActive] = useState(0);
  const heroProducts = products.slice(0, 3);
  const current = heroProducts[active];
  const { addItem } = useCartStore();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % heroProducts.length), 6000);
    return () => clearInterval(t);
  }, [heroProducts.length]);

  const handleQuickAdd = (p: Product) => {
    addItem(p, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="relative min-h-[82vh] md:min-h-[88vh] flex items-center pt-8 pb-14 bg-gradient-to-b from-[#FAF8F5] via-white to-white overflow-hidden max-w-[1400px] mx-auto px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center py-4">
          {/* Trust Banner */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-900 text-xs font-semibold w-fit mb-6 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
            <span>Hakim Formulated · 100% Shudh Ayurvedic Medicine</span>
          </div>

          {/* Product Headline with Urdu Accent */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="font-urdu text-2xl md:text-3xl text-emerald-800">
                {current.urduName}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-stone-300"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-stone-500">
                {current.category || 'Remedy'}
              </span>
            </div>

            <h1 className="font-bebas text-[clamp(48px,8vw,100px)] leading-[0.95] text-stone-900 uppercase">
              {current.name}
            </h1>
            <p className="font-bebas text-2xl md:text-3xl text-stone-500 uppercase tracking-wide">
              {current.tagline}
            </p>
          </div>

          <p className="font-sans text-sm md:text-base text-stone-600 max-w-lg leading-relaxed mb-6">
            {current.description}
          </p>

          {/* Key Benefits Pill Badges */}
          <div className="flex flex-wrap gap-2 mb-8">
            {current.benefits.slice(0, 3).map((benefit, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-medium"
              >
                <Check className="h-3 w-3 text-emerald-700" />
                <span>{benefit}</span>
              </span>
            ))}
          </div>

          {/* Pricing & CTA Buttons */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            <div className="flex items-baseline gap-2.5">
              <span className="font-bebas text-4xl text-stone-900">
                ₹{current.price.toLocaleString('en-IN')}
              </span>
              <span className="font-sans text-sm text-stone-400 line-through">
                ₹{current.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                SAVE {Math.round(((current.originalPrice - current.price) / current.originalPrice) * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuickAdd(current)}
                className="px-6 py-3.5 bg-stone-900 hover:bg-emerald-800 text-white rounded-full font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm flex items-center gap-2"
              >
                {added ? <Check className="h-4 w-4 text-emerald-300" /> : <Plus className="h-4 w-4" />}
                <span>{added ? 'Added to Bag' : 'Order Now (COD)'}</span>
              </button>

              <Link
                href={`/products/${current.id}`}
                className="px-5 py-3.5 border border-stone-300 hover:border-stone-900 rounded-full font-sans text-xs font-bold uppercase tracking-widest text-stone-800 hover:bg-stone-50 transition-colors flex items-center gap-2"
              >
                <span>Full Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Thumbnail Slider Selectors */}
          <div className="flex items-center gap-3 mt-10 pt-6 border-t border-stone-200/80">
            {heroProducts.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 px-3 py-2 rounded-2xl transition-all border text-left ${
                  active === i
                    ? 'border-stone-900 bg-white shadow-xs'
                    : 'border-transparent hover:border-stone-200 opacity-60'
                }`}
              >
                <div
                  className="relative h-10 w-10 rounded-xl overflow-hidden flex items-center justify-center shrink-0"
                  style={{ backgroundColor: p.cardBg }}
                >
                  <Image src={p.image} alt={p.name} width={32} height={32} className="object-contain" />
                </div>
                <div className="hidden sm:block">
                  <div className="font-bebas text-sm text-stone-900 leading-none">{p.name}</div>
                  <div className="text-[10px] font-bold text-emerald-800">₹{p.price}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column Showcase Card (5 cols) */}
        <div className="lg:col-span-5 relative">
          <div
            className="relative w-full aspect-square rounded-[36px] overflow-hidden shadow-2xl transition-all duration-700 flex items-center justify-center p-8 border border-stone-200/60"
            style={{ backgroundColor: current.cardBg }}
          >
            <Image
              src={current.image}
              alt={current.name}
              fill
              className="object-contain p-12 transition-transform duration-700 hover:scale-105"
              priority
            />

            {/* Badges floating on card */}
            <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-stone-200 text-stone-900 text-xs font-bold flex items-center gap-1.5 shadow-xs">
              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              <span>{current.rating || 4.9} ({current.reviewCount || 400}+ verified)</span>
            </div>

            <div className="absolute bottom-5 right-5 bg-stone-900/90 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-semibold flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Lab Certified 100% Pure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const { addItem } = useCartStore();
  const [addedMap, setAddedMap] = useState<{ [id: string]: boolean }>({});

  const handleQuickAdd = (p: Product) => {
    addItem(p, 1);
    setAddedMap((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedMap((prev) => ({ ...prev, [p.id]: false }));
    }, 2000);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribing(true);
    try {
      await supabase.from('newsletter_subscribers').insert([{ email }]);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch {
      setSubscribed(true);
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-emerald-800 selection:text-white">
      <Navbar />

      {/* ─── 1. HERO PRODUCT SLIDER ─── */}
      <HeroSlider />

      {/* ─── 2. CATEGORY QUICK-BROWSE BAR ─── */}
      <div className="border-y border-stone-200 bg-[#FAF8F5] py-4 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          {[
            { label: 'All Remedies', href: '/shop' },
            { label: 'Liver Detox (جگر)', href: '/shop?cat=liver' },
            { label: 'Men\'s Vitality (مردانہ قوت)', href: '/shop?cat=vitality' },
            { label: 'Blood Sugar Balance', href: '/shop?cat=sugar' },
            { label: 'Women\'s Wellness (ناری)', href: '/shop?cat=women' },
            { label: 'Immunity & Rasayana', href: '/shop?cat=immunity' },
          ].map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="px-4 py-2 rounded-full bg-white border border-stone-200 text-stone-800 hover:border-stone-900 text-xs font-semibold whitespace-nowrap transition-all shadow-2xs hover:bg-stone-50"
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ─── 3. OUR FORMULATIONS (PRODUCT GRID) ─── */}
      <section className="py-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-widest mb-2">
              <Leaf className="h-4 w-4" />
              <span>Authentic Apothecary</span>
            </div>
            <h2 className="font-bebas text-[clamp(40px,6vw,72px)] leading-none text-stone-900 uppercase">
              Classical Herbal Remedies
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest font-bold text-stone-900 hover:text-emerald-800 flex items-center gap-2 border-b border-stone-900 pb-1"
          >
            <span>View All {products.length} Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => {
            const isAdded = !!addedMap[p.id];
            return (
              <div
                key={p.id}
                className="group flex flex-col rounded-3xl p-5 border border-stone-200/80 bg-white hover:shadow-xl transition-all duration-300"
              >
                {/* Image Box */}
                <div
                  className="relative aspect-square rounded-2xl overflow-hidden mb-5 flex items-center justify-center"
                  style={{ backgroundColor: p.cardBg }}
                >
                  <Link href={`/products/${p.id}`} className="absolute inset-0 z-10" />
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 right-3.5 bg-stone-900 text-white font-sans text-[10px] font-bold px-2.5 py-1 rounded-full z-20">
                    SAVE {Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%
                  </div>
                  <div className="absolute top-3.5 left-3.5 font-urdu text-sm font-bold text-stone-800 z-20">
                    {p.urduName}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block mb-1">
                      {p.category || 'Ayurvedic Formula'}
                    </span>
                    <Link
                      href={`/products/${p.id}`}
                      className="font-bebas text-3xl text-stone-900 tracking-wide hover:text-emerald-800 transition-colors uppercase"
                    >
                      {p.name}
                    </Link>
                    <p className="text-xs text-stone-500 font-medium line-clamp-1 mt-0.5">
                      {p.tagline}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <div className="font-bebas text-2xl text-stone-900">
                        ₹{p.price.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[11px] text-stone-400 line-through">
                        ₹{p.originalPrice.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <button
                      onClick={() => handleQuickAdd(p)}
                      className={`px-4 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                        isAdded
                          ? 'bg-emerald-700 text-white'
                          : 'bg-stone-900 hover:bg-stone-800 text-white'
                      }`}
                    >
                      {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      <span>{isAdded ? 'Added' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 4. WHY TRUST US (THE 4 PILLARS) ─── */}
      <section className="bg-[#FAF8F5] border-y border-stone-200 py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block mb-2">
              Our Purity Standard
            </span>
            <h2 className="font-bebas text-[clamp(36px,5vw,60px)] leading-none text-stone-900 uppercase">
              Asli Dawai, Asli Faida
            </h2>
            <p className="text-xs md:text-sm text-stone-600 mt-2 leading-relaxed">
              No chemical shortcuts. Every formulation is made according to traditional Unani and Ayurvedic texts with pure Himalayan extracts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Leaf,
                title: '100% Shudh Herbs',
                desc: 'Hand-picked Kutki, Shilajit, Ashwagandha, and pure Kesar. Zero synthetic adulterants.',
              },
              {
                icon: History,
                title: 'Hakim Heritage',
                desc: 'Formulas refined through 3 generations of clinical practice and classical wisdom.',
              },
              {
                icon: FlaskConical,
                title: 'Lab Verified',
                desc: 'Heavy-metal screened and standardized for bio-active potency before bottle sealing.',
              },
              {
                icon: Truck,
                title: 'Express Delivery',
                desc: 'Discrete, tamper-proof packaging delivered anywhere in India within 3–4 working days.',
              },
            ].map((pillar, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs flex flex-col justify-between"
              >
                <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-5">
                  <pillar.icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bebas text-2xl text-stone-900 uppercase tracking-wide mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-stone-500 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. CONFIDENTIAL HAKIM CONSULTATION BANNER ─── */}
      <section className="py-16 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#1A261D] to-[#25392B] text-white p-8 md:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800">
              Confidential Patient Consultation
            </span>
            <h2 className="font-bebas text-[clamp(36px,5vw,64px)] leading-none text-white uppercase">
              Need Personal Advice for Your Health?
            </h2>
            <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
              Unsure which remedy is right for your condition? Speak directly with our resident Hakim for discrete, personalized Ayurvedic guidance regarding liver, vitality, or sugar balance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto px-6 py-4 bg-emerald-500 hover:bg-emerald-400 text-stone-950 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <Phone className="h-4 w-4" />
              <span>Call Hakim (+91 98765 43210)</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-4 border border-white/30 hover:border-white text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all text-center"
            >
              Send Message
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 6. NEWSLETTER (15% OFF) ─── */}
      <section className="border-t border-stone-200 py-16 px-6 md:px-12 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block mb-1">
              Join Our Dawakhana Circle
            </span>
            <h2 className="font-bebas text-[clamp(36px,4vw,56px)] leading-none text-stone-900 uppercase">
              Get 15% Off Your First Remedy
            </h2>
            <p className="text-xs text-stone-500 mt-1 max-w-sm">
              Receive traditional health remedies, dietary advice, and seasonal detox guides.
            </p>
          </div>

          <div className="w-full md:max-w-md">
            {subscribed ? (
              <div className="p-4 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold text-center border border-emerald-300">
                ✓ Shukriya! Coupon code TIBB15 sent to your email.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex bg-white rounded-full p-1.5 border border-stone-300 shadow-xs">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3 text-xs bg-transparent text-stone-900 outline-none placeholder:text-stone-400 min-w-0"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap disabled:opacity-50"
                >
                  {subscribing ? '...' : 'Claim 15%'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ─── 7. LUXURY FOOTER ─── */}
      <footer className="bg-[#121A14] text-stone-300 py-16 px-6 md:px-12 border-t border-emerald-950">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pb-14 border-b border-stone-800">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="font-bebas text-2xl text-white tracking-wider">Tibb e Desi</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-xs">
              Ancient Ayurvedic and Unani apothecary formulas, prepared in small batches with genuine herbs for natural vitality.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Remedies</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><Link href="/products/jigar-gold" className="hover:text-white transition-colors">Jigar Gold (Liver Detox)</Link></li>
              <li><Link href="/products/mard-e-kamil" className="hover:text-white transition-colors">Mard e Kamil (Vitality)</Link></li>
              <li><Link href="/products/madhumehari" className="hover:text-white transition-colors">Madhumehari (Sugar Care)</Link></li>
              <li><Link href="/products/nari-amrit" className="hover:text-white transition-colors">Nari Amrit (Women&apos;s Care)</Link></li>
              <li><Link href="/products/shahi-josh" className="hover:text-white transition-colors">Shahi Josh (Stamina)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Dawakhana</h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Our Hakims</Link></li>
              <li><Link href="/journal" className="hover:text-white transition-colors">Ayurvedic Journal</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Confidential Consultation</Link></li>
              <li><a href="http://localhost:3001" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300">Staff Portal (Admin)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Helpline</h4>
            <p className="text-xs text-stone-400 mb-2">Speak to our Ayurvedic care specialist:</p>
            <p className="font-mono text-sm text-emerald-400 font-bold mb-3">+91 98765 43210</p>
            <p className="text-[11px] text-stone-500">Mon–Sat: 10:00 AM – 6:30 PM IST</p>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Tibb e Desi Dawakhana. All rights reserved.</p>
          <p className="text-[11px] text-stone-600">Pure Ayurvedic Proprietary Medicine · GMP & AYUSH Standards</p>
        </div>
      </footer>
    </div>
  );
}

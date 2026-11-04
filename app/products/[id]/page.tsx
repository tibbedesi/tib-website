'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { Check, ArrowLeft, Minus, Plus, Star, ShieldCheck, Truck, Phone } from 'lucide-react';
import Link from 'next/link';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const p = products.find((prod) => prod.id === resolvedParams.id);

  if (!p) {
    notFound();
  }

  const { addItem } = useCartStore();
  const [tab, setTab] = useState<'benefits' | 'ingredients' | 'how'>('benefits');
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const tabRows: Record<typeof tab, string[]> = {
    benefits: p.benefits,
    ingredients: p.ingredients,
    how: [p.howToUse],
  };

  const relatedProducts = products.filter((item) => item.id !== p.id).slice(0, 3);

  const handleAddToCart = () => {
    addItem(p, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans selection:bg-emerald-800 selection:text-white">
      <Navbar />

      {/* Breadcrumb & Navigation */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-8 pb-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-stone-900 transition-colors bg-white px-4 py-2 rounded-full border border-stone-200 shadow-2xs"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Remedies</span>
        </Link>
      </div>

      {/* Main Product Showcase Section */}
      <section className="pt-2 pb-16 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="bg-white rounded-3xl p-6 md:p-12 border border-stone-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Image Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div
              className="relative aspect-square rounded-3xl overflow-hidden shadow-lg flex items-center justify-center border border-stone-200/60"
              style={{ backgroundColor: p.cardBg }}
            >
              <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-contain p-10 transition-transform duration-700 hover:scale-105"
                priority
              />
              <div className="absolute top-4 right-4 bg-stone-900 text-white font-sans text-xs font-bold px-3 py-1.5 rounded-full">
                SAVE {Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%
              </div>
              <div className="absolute top-4 left-4 font-urdu text-lg font-bold text-stone-800">
                {p.urduName}
              </div>
            </div>

            {/* Badges under image */}
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="p-2.5 rounded-2xl bg-stone-50 border border-stone-100 text-[11px] font-semibold text-stone-700">
                <span>🌿 100% Herbal</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-stone-50 border border-stone-100 text-[11px] font-semibold text-stone-700">
                <span>⚡ Fast Action</span>
              </div>
              <div className="p-2.5 rounded-2xl bg-stone-50 border border-stone-100 text-[11px] font-semibold text-stone-700">
                <span>🚚 Free Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Content & Actions (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {p.category || 'Ayurvedic Proprietary Medicine'}
                </span>
                <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  <span>{p.rating || 4.9}</span>
                  <span className="text-stone-400 font-normal">({p.reviewCount || 300}+ reviews)</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <h1 className="font-bebas text-[clamp(44px,6vw,72px)] leading-none text-stone-900 uppercase">
                  {p.name}
                </h1>
                <span className="font-urdu text-2xl text-emerald-800 shrink-0">
                  {p.urduName}
                </span>
              </div>

              <p className="font-bebas text-xl md:text-2xl text-stone-500 uppercase tracking-wide mt-1">
                {p.tagline}
              </p>

              <p className="text-xs md:text-sm text-stone-600 leading-relaxed mt-4 font-normal">
                {p.description}
              </p>
            </div>

            {/* Price Box & Add to Cart Block */}
            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-stone-200/80 space-y-5">
              <div className="flex items-baseline gap-3">
                <span className="font-bebas text-5xl text-stone-900">
                  ₹{(p.price * quantity).toLocaleString('en-IN')}
                </span>
                <span className="text-base text-stone-400 line-through">
                  ₹{(p.originalPrice * quantity).toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  SAVE ₹{((p.originalPrice - p.price) * quantity).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                {/* Quantity Counter */}
                <div className="flex items-center justify-between border border-stone-300 bg-white rounded-full h-14 px-3 w-full sm:w-36 shrink-0">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="text-stone-400 hover:text-stone-900 p-2"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-sans font-bold text-sm text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="text-stone-400 hover:text-stone-900 p-2"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Add to Cart CTA */}
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex items-center justify-center w-full px-8 rounded-full h-14 font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md ${
                    added ? 'bg-emerald-700 text-white' : 'bg-stone-900 hover:bg-stone-800 text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {added ? <Check className="h-4 w-4 text-emerald-300" /> : <Plus className="h-4 w-4" />}
                    {added ? 'Added to Remedy Bag' : 'Order Now (Cash on Delivery)'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs text-stone-500 pt-2 gap-2">
                <span className="flex items-center gap-1.5 font-medium">
                  <Truck className="h-3.5 w-3.5 text-emerald-700" />
                  Free Express Delivery across India
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                  Cash on Delivery Accepted
                </span>
              </div>
            </div>

            {/* Formulation Deep Dive Tabs */}
            <div className="space-y-4 pt-2">
              <div className="flex gap-2 flex-wrap border-b border-stone-200 pb-3">
                {(['benefits', 'ingredients', 'how'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`font-sans text-xs uppercase tracking-wider font-bold px-4 py-2 rounded-full transition-all duration-200 ${
                      tab === t
                        ? 'bg-stone-900 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {t === 'how' ? 'Dosage & Instructions' : t === 'ingredients' ? 'Herbal Ingredients' : 'Key Health Benefits'}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5 min-h-[110px] pt-1">
                {tabRows[tab].map((item, i) => (
                  <div key={`${tab}-${i}`} className="flex items-start gap-3 text-xs md:text-sm text-stone-700">
                    <div className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hakim Consultation Callout */}
        <div className="mt-12 rounded-3xl bg-[#1A261D] text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-bebas text-2xl uppercase tracking-wide">
              Have questions about dosage or suitability?
            </h3>
            <p className="text-xs text-stone-300 mt-0.5">
              Our resident Hakim is available for free confidential guidance before you order.
            </p>
          </div>
          <a
            href="tel:+919876543210"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-stone-950 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <Phone className="h-4 w-4" />
            <span>Call Hakim (+91 98765 43210)</span>
          </a>
        </div>

        {/* Related Remedies */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block mb-1">
                Complementary Formulations
              </span>
              <h2 className="font-bebas text-4xl text-stone-900 uppercase">
                Related Remedies
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-bold uppercase tracking-wider text-stone-800 hover:text-emerald-800"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.id}`}
                className="group bg-white rounded-3xl p-5 border border-stone-200 hover:shadow-lg transition-all"
              >
                <div
                  className="relative aspect-square rounded-2xl overflow-hidden mb-4 flex items-center justify-center"
                  style={{ backgroundColor: rel.cardBg }}
                >
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-bebas text-2xl text-stone-900 uppercase group-hover:text-emerald-800 transition-colors">
                  {rel.name}
                </h3>
                <p className="text-xs text-stone-500 truncate">{rel.tagline}</p>
                <div className="flex items-baseline gap-2 mt-3 font-bebas text-xl text-stone-900">
                  <span>₹{rel.price}</span>
                  <span className="text-xs text-stone-400 line-through">₹{rel.originalPrice}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

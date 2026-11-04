'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { products, Product } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Plus, Check, Sparkles } from 'lucide-react';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const { addItem } = useCartStore();
  const [addedMap, setAddedMap] = useState<{ [id: string]: boolean }>({});

  const categories = [
    { id: 'all', label: 'All Remedies' },
    { id: 'Liver & Gut', label: 'Liver & Digestion' },
    { id: "Men's Health", label: "Men's Vitality" },
    { id: 'Blood Sugar', label: 'Sugar Balance' },
    { id: "Women's Health", label: "Women's Wellness" },
    { id: 'Immunity & Detox', label: 'Immunity & Ojas' },
  ];

  const handleQuickAdd = (p: Product) => {
    addItem(p, 1);
    setAddedMap((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedMap((prev) => ({ ...prev, [p.id]: false }));
    }, 2000);
  };

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.tagline.toLowerCase().includes(search.toLowerCase()) ||
      p.urduName.includes(search);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-white border-b border-stone-200 py-12 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-widest mb-2">
            <Sparkles className="h-4 w-4" />
            <span>Complete Herbal Apothecary</span>
          </div>
          <h1 className="font-bebas text-[clamp(44px,7vw,84px)] leading-none text-stone-900 uppercase">
            Ayurvedic Medicines & Formulations
          </h1>
          <p className="text-xs md:text-sm text-stone-600 mt-2 max-w-xl leading-relaxed">
            Prepared in accordance with ancient Unani and Ayurvedic pharmacopeias. Free from artificial fillers, binders, or synthetic preservatives.
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10 space-y-8">
        {/* Filters & Search Control Bar */}
        <div className="bg-white p-4 rounded-3xl border border-stone-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search remedy, herb, illness..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs bg-stone-50 border border-stone-200 rounded-full focus:outline-none focus:border-stone-900 transition-colors"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-3xl border border-stone-200">
            <h3 className="font-bebas text-2xl text-stone-800">No Remedies Found</h3>
            <p className="text-xs text-stone-500 mt-1">Try clearing your search filter.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearch(''); }}
              className="mt-4 px-5 py-2.5 bg-stone-900 text-white rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p) => {
              const isAdded = !!addedMap[p.id];
              return (
                <div
                  key={p.id}
                  className="group bg-white rounded-3xl p-5 border border-stone-200 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Image Card */}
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

                    {/* Meta */}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block mb-1">
                      {p.category || 'Classical Formula'}
                    </span>
                    <Link
                      href={`/products/${p.id}`}
                      className="font-bebas text-3xl text-stone-900 tracking-wide hover:text-emerald-800 transition-colors uppercase block"
                    >
                      {p.name}
                    </Link>
                    <p className="text-xs text-stone-500 font-medium line-clamp-2 mt-1 leading-relaxed">
                      {p.tagline}
                    </p>

                    {/* Key Ingredients Chip */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={i} className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="pt-5 mt-5 border-t border-stone-100 flex items-center justify-between">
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { CartSheet } from '../cart/CartSheet';
import { X, Phone, Sparkles, Leaf } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#1A261D] text-[#DCE7DD] text-[11px] py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 border-b border-emerald-950">
        <span className="flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-emerald-400" />
          <span>100% Shudh Desi Jadi Bootiyan · Certified AYUSH Quality</span>
        </span>
        <span className="hidden sm:inline opacity-40">|</span>
        <span className="hidden sm:inline">
          Free Express Delivery on all orders above ₹999 · Cash on Delivery Available
        </span>
      </div>

      {/* Main Header */}
      <header
        id="main-header"
        className={`sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'shadow-sm border-b border-stone-200 py-3' : 'border-b border-stone-100 py-4'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-9 w-9 bg-gradient-to-br from-emerald-800 to-[#1A261D] rounded-xl flex items-center justify-center text-emerald-300 shadow-xs group-hover:scale-105 transition-transform">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-bebas text-2xl tracking-wider text-stone-900 group-hover:text-emerald-800 transition-colors uppercase leading-none">
                  Tibb e Desi
                </span>
                <span className="text-[11px] font-urdu text-emerald-700 hidden sm:inline">
                  طبِ دیسی
                </span>
              </div>
              <p className="text-[10px] text-stone-500 font-sans tracking-widest uppercase font-semibold">
                Dawakhana & Wellness
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {[
              { label: 'Shop Remedies', href: '/shop' },
              { label: 'About Us', href: '/about' },
              { label: 'Journal', href: '/journal' },
              { label: 'Hakim Consultation', href: '/contact' },
            ].map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-200 py-1 ${
                    active
                      ? 'text-emerald-800 border-b-2 border-emerald-800'
                      : 'text-stone-700 hover:text-emerald-800'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Section: Contact Helpline + Cart + Menu */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200/80 text-stone-800 text-xs font-semibold transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-emerald-700" />
              <span>+91 98765 43210</span>
            </a>

            <div className="pl-2 border-l border-stone-200 flex items-center gap-3">
              <CartSheet />

              {/* Mobile hamburger */}
              <button
                id="mobile-menu-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col items-center justify-center w-8 h-8 rounded-lg hover:bg-stone-100 transition-colors"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              >
                {menuOpen ? (
                  <X className="h-5 w-5 text-stone-900" />
                ) : (
                  <div className="flex flex-col gap-1 w-5 items-end">
                    <span className="block h-[2px] w-5 bg-stone-900 rounded-full" />
                    <span className="block h-[2px] w-3.5 bg-stone-900 rounded-full" />
                    <span className="block h-[2px] w-5 bg-stone-900 rounded-full" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute top-[100px] left-4 right-4 bg-white rounded-3xl shadow-2xl p-6 border border-stone-200 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="font-bebas text-xl text-stone-900">Explore Tibb e Desi</span>
              <button onClick={() => setMenuOpen(false)} className="p-1 text-stone-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {[
                { label: 'Shop All Remedies', path: '/shop' },
                { label: 'About Dawakhana', path: '/about' },
                { label: 'Ayurvedic Journal', path: '/journal' },
                { label: 'Contact & Hakim Advice', path: '/contact' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="font-bebas text-2xl text-stone-900 hover:text-emerald-800 transition-colors uppercase tracking-wide flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-stone-300 text-lg">→</span>
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-stone-100">
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-2 py-3 bg-stone-900 text-white rounded-2xl text-xs font-bold uppercase tracking-wider"
              >
                <Phone className="h-4 w-4 text-emerald-400" />
                <span>Call Hakim Sahab (+91 98765 43210)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingBag, BookOpen, Phone } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Shop', path: '/shop', icon: ShoppingBag },
    { label: 'Journal', path: '/journal', icon: BookOpen },
    { label: 'Contact', path: '/contact', icon: Phone },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#e5e5e5] z-50 px-6 py-3 flex justify-between items-center pb-[env(safe-area-inset-bottom)]">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        const Icon = item.icon;
        
        return (
          <Link 
            key={item.label} 
            href={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-[#111]' : 'text-[#999]'}`}
          >
            <Icon className="h-5 w-5" strokeWidth={isActive ? 2 : 1.5} />
            <span className="font-inter text-[10px] uppercase tracking-widest">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

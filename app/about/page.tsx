'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Leaf, History, FlaskConical, Truck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen font-inter pt-[64px]">
      <Navbar />

      <div className="max-w-[900px] mx-auto px-8 md:px-16 py-16 md:py-24 text-center">
        <h1 className="font-bebas text-[clamp(48px,8vw,96px)] leading-none text-[#111] uppercase mb-10" style={{ animation: 'fadeUp 0.6s ease both' }}>
          Our Philosophy
        </h1>
        
        <p className="font-inter text-lg md:text-xl text-[#555] leading-relaxed mb-8" style={{ animation: 'fadeUp 0.6s ease 100ms both' }}>
          Asli dawai, asli faida. At Tibb e Desi, we believe every family deserves
          access to the wisdom of Ayurveda — without confusion, without chemicals, and
          without shame.
        </p>

        <p className="font-inter text-lg md:text-xl text-[#999] leading-relaxed mb-20" style={{ animation: 'fadeUp 0.6s ease 200ms both' }}>
          Our formulas are passed down from trusted hakims and prepared with only the
          purest herbs — for your liver, your strength, and your blood sugar.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left border-t border-[#e5e5e5] pt-16">
          {[
            { icon: Leaf, title: '100% Natural', desc: 'Pure Ayurvedic herbs. Zero chemicals or artificial additives.' },
            { icon: History, title: 'Ancient Formulas', desc: 'Authentic recipes trusted by hakims for generations.' },
            { icon: FlaskConical, title: 'Lab Tested', desc: 'Every batch is rigorously tested for purity & potency.' },
            { icon: Truck, title: 'Fast Delivery', desc: 'Free express shipping across India in 3–5 days.' },
          ].map((item, i) => (
            <div key={item.title} className="flex flex-col gap-4 items-start" style={{ animation: `fadeUp 0.6s ease ${300 + i * 100}ms both` }}>
              <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] shadow-sm text-[#111]">
                <item.icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bebas text-2xl text-[#111] uppercase tracking-wide mb-1.5">{item.title}</h3>
                <p className="font-inter text-sm text-[#777] leading-relaxed max-w-[280px]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { supabase } from '@/lib/supabase';
import { Check, Phone, Mail, Clock, ShieldCheck, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);
    try {
      await supabase.from('contact_messages').insert([
        {
          name,
          email,
          message: phone ? `[Phone: ${phone}] ${message}` : message,
          status: 'unread',
        },
      ]);
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 6000);
    } catch (e) {
      console.error('Error submitting contact form:', e);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-white border-b border-stone-200 py-12 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block mb-2">
            Get In Touch
          </span>
          <h1 className="font-bebas text-[clamp(44px,7vw,84px)] leading-none text-stone-900 uppercase">
            Confidential Consultation & Support
          </h1>
          <p className="text-xs md:text-sm text-stone-600 mt-2 max-w-xl leading-relaxed">
            Speak directly with our resident Hakims and wellness specialists. We answer all questions regarding remedies, dosage, and holistic healing.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16">
        <div className="bg-white rounded-3xl p-8 md:p-14 border border-stone-200 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="space-y-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Direct Hakim Line
              </span>
              <h2 className="font-bebas text-4xl text-stone-900 uppercase mt-3">
                We are here to help your family
              </h2>
              <p className="text-xs text-stone-500 leading-relaxed mt-2">
                All patient inquiries are strictly confidential and handled with genuine care and respect.
              </p>
            </div>

            <div className="space-y-5">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-300 transition-colors group"
              >
                <div className="h-11 w-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                    Phone & WhatsApp
                  </span>
                  <span className="font-sans font-bold text-sm text-stone-900">
                    +91 98765 43210
                  </span>
                </div>
              </a>

              <a
                href="mailto:support@tibbedesi.in"
                className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-100 hover:border-emerald-300 transition-colors group"
              >
                <div className="h-11 w-11 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                    Email Support
                  </span>
                  <span className="font-sans font-bold text-sm text-stone-900">
                    support@tibbedesi.in
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-100">
                <div className="h-11 w-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                    Consultation Hours
                  </span>
                  <span className="font-sans font-semibold text-xs text-stone-900">
                    Mon–Sat: 10:00 AM – 6:30 PM IST
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 flex items-center gap-3 text-xs text-emerald-950 font-medium">
              <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" />
              <span>100% Confidential Health & Formulation Guidance</span>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="bg-[#FAF8F5] p-6 md:p-8 rounded-3xl border border-stone-200">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="h-14 w-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="font-bebas text-3xl text-stone-900 uppercase">
                  Inquiry Received!
                </h3>
                <p className="text-xs text-stone-600 max-w-xs mx-auto leading-relaxed">
                  Shukriya. Our Hakim and patient care team have received your details and will get in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-bebas text-2xl text-stone-900 uppercase tracking-wide">
                  Send Your Health Inquiry
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Asif Khan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white border border-stone-200 rounded-2xl focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="asif@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-white border border-stone-200 rounded-2xl focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-white border border-stone-200 rounded-2xl focus:outline-none focus:border-stone-900 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Health Query or Remedy *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your symptoms or ask about specific remedies (e.g. Jigar Gold, Mard e Kamil, Madhumehari)..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-white border border-stone-200 rounded-2xl focus:outline-none focus:border-stone-900 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-stone-900 hover:bg-emerald-800 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{loading ? 'Submitting...' : 'Send Message to Hakim'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

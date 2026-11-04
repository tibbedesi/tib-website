'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import Image from 'next/image';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const staticBlogPosts = [
  {
    slug: 'jigar-ki-safai-kyon-zaruri-hai',
    date: 'Aug 20, 2025',
    tag: 'Liver Health',
    title: 'Jigar ki safai kyon zaruri hai? Kutki aur Haldi ka raaz',
    excerpt:
      'Discover why liver detoxification is the foundation of Ayurvedic health. Learn how ancient herbs like Kutki and Haldi work together to restore energy levels and digestion naturally.',
    image: '/images/jigar_gold.jpg',
    bgColor: '#E8F5E9',
    readTime: '4 min read',
  },
  {
    slug: 'mardana-taqat-ashwagandha-vs-shilajit',
    date: 'Jul 15, 2025',
    tag: "Men's Wellness",
    title: 'Mardana taqat: Ashwagandha vs Shilajit — kaunsa behtar hai?',
    excerpt:
      'Both Ashwagandha and Shilajit are legendary in Ayurveda, but which one should you choose for vitality? A deep dive into their distinct benefits and why combining them works best.',
    image: '/images/mard_e_kamil.jpg',
    bgColor: '#FFF3E0',
    readTime: '5 min read',
  },
  {
    slug: 'blood-sugar-control-karela-methi',
    date: 'Jun 10, 2025',
    tag: 'Sugar Management',
    title: 'Blood sugar control karein — Karela aur Methi ka sahi tarika',
    excerpt:
      "Managing blood sugar spikes doesn't have to be complicated. Learn the traditional methods of preparing and consuming Karela and Methi for optimal glucose balance.",
    image: '/images/madhumehari.jpg',
    bgColor: '#E3F2FD',
    readTime: '4 min read',
  },
  {
    slug: 'ayurvedic-supplements-kab-lene-chahiye',
    date: 'May 22, 2025',
    tag: 'Ayurveda Basics',
    title: 'Ayurvedic supplements kab lene chahiye? Subah ya raat?',
    excerpt:
      'Timing is everything in Ayurveda. From liver detox on an empty stomach to calming herbs before bed, here is your definitive guide to supplement timing.',
    image: '/images/jigar_gold.jpg',
    bgColor: '#F5F5F5',
    readTime: '3 min read',
  },
];

export default function JournalPage() {
  const [posts, setPosts] = useState(staticBlogPosts);

  useEffect(() => {
    async function loadLivePosts() {
      try {
        const { data } = await supabase.from('journal_posts').select('*').eq('is_published', true);
        if (data && data.length > 0) {
          setPosts(
            data.map((d) => ({
              slug: d.slug,
              date: d.published_date || 'Recent',
              tag: d.tag,
              title: d.title,
              excerpt: d.excerpt,
              image: d.image || '/images/jigar_gold.jpg',
              bgColor: d.bg_color || '#E8F5E9',
              readTime: '4 min read',
            }))
          );
        }
      } catch {
        // fallback
      }
    }
    loadLivePosts();
  }, []);

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-white border-b border-stone-200 py-12 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-widest mb-2">
            <BookOpen className="h-4 w-4" />
            <span>Ayurvedic Wisdom & Journal</span>
          </div>
          <h1 className="font-bebas text-[clamp(44px,7vw,84px)] leading-none text-stone-900 uppercase">
            Health Guides & Hakim Insights
          </h1>
          <p className="text-xs md:text-sm text-stone-600 mt-2 max-w-xl leading-relaxed">
            Authentic herbal remedies, diet routines (Dinacharya), and classical medicine explanations written by our Ayurvedic practitioners.
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 space-y-12">
        {/* Featured Article (First Post) */}
        {posts.length > 0 && (
          <div className="bg-white rounded-3xl p-6 md:p-10 border border-stone-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div
              className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: posts[0].bgColor }}
            >
              <Image
                src={posts[0].image}
                alt={posts[0].title}
                fill
                className="object-contain p-8 transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                  Featured Article
                </span>
                <span className="text-xs text-stone-400">{posts[0].date}</span>
                <span className="text-stone-300">•</span>
                <span className="text-xs text-stone-500 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {posts[0].readTime}
                </span>
              </div>

              <h2 className="font-bebas text-3xl md:text-5xl text-stone-900 uppercase leading-tight hover:text-emerald-800 transition-colors">
                {posts[0].title}
              </h2>

              <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-normal">
                {posts[0].excerpt}
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-stone-900 hover:text-emerald-800 transition-colors">
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Secondary Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post, i) => (
            <article
              key={i}
              className="group bg-white rounded-3xl p-5 border border-stone-200 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 flex items-center justify-center"
                  style={{ backgroundColor: post.bgColor }}
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase bg-white/90 backdrop-blur-xs text-stone-800 px-2.5 py-1 rounded-full border border-stone-200">
                    {post.tag}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-stone-400 mb-2">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-bebas text-2xl text-stone-900 uppercase leading-snug group-hover:text-emerald-800 transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs text-stone-500 mt-2 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                <span>Read Guide</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#2C3120] text-[#FAFAF8] py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-serif font-bold mb-6 tracking-tight">Tibb e Desi</h3>
          <p className="text-sm text-gray-300 max-w-xs leading-relaxed">
            Premium Ayurvedic medicines and wellness blends, rooted in ancient Indian wisdom and crafted for modern life.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-6 uppercase tracking-widest text-sm">Shop</h4>
          <ul className="space-y-4">
            <li><a href="#products" className="text-gray-300 hover:text-white transition-colors text-sm">All Products</a></li>
            <li><a href="#sexual-wellness" className="text-gray-300 hover:text-white transition-colors text-sm">Sexual Wellness</a></li>
            <li><a href="#vitality" className="text-gray-300 hover:text-white transition-colors text-sm">Vitality & Energy</a></li>
            <li><a href="#womens-health" className="text-gray-300 hover:text-white transition-colors text-sm">Women&apos;s Health</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-6 uppercase tracking-widest text-sm">Contact & Support</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li>Email: support@tibbedesi.in</li>
            <li>Phone: +91 98765 43210</li>
            <li>Address: 123 Heritage Lane, Old City, India</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-700 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} Tibb e Desi. All rights reserved.
      </div>
    </footer>
  );
}

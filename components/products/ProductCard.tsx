'use client';

import Image from 'next/image';
import { Product } from '@/data/products';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
  offset?: boolean; // creates the staggered vertical offset like TeaFlow
}

export function ProductCard({ product, offset }: ProductCardProps) {
  const { addItem } = useCartStore();

  return (
    <div className={`group flex flex-col ${offset ? 'md:mt-[-80px]' : ''}`}>
      {/* Image box */}
      <div className="relative overflow-hidden bg-[#e8e3d9] aspect-square cursor-pointer">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
        />
        {/* Add to cart overlay — slides up from bottom on hover */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button
            id={`add-to-cart-${product.id}`}
            onClick={() => addItem(product)}
            className="w-full bg-[#1a1a1a] text-white font-inter text-xs uppercase tracking-[0.2em] py-5 hover:bg-[#333] transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="pt-4 flex flex-col gap-0.5">
        <div className="flex items-start justify-between">
          <h3 className="font-playfair text-lg font-medium text-[#1a1a1a] leading-snug">{product.name}</h3>
          <span className="font-inter text-sm font-medium text-[#1a1a1a] mt-1 ml-2 whitespace-nowrap">₹{product.price.toLocaleString('en-IN')}</span>
        </div>
        <p className="font-inter text-sm text-gray-500">{product.tagline}</p>
      </div>
    </div>
  );
}

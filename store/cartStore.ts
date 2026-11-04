import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../data/products';

export interface CartItem extends Product {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          return existing
            ? { items: state.items.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i) }
            : { items: [...state.items, { ...product, quantity }] };
        }),
      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      updateQuantity: (id, qty) =>
        set((s) => ({ items: s.items.map((i) => i.id === id ? { ...i, quantity: Math.max(1, qty) } : i) })),
      clearCart: () => set({ items: [] }),
      getTotalItems: () => get().items.reduce((t, i) => t + i.quantity, 0),
      getTotalPrice: () => get().items.reduce((t, i) => t + i.price * i.quantity, 0),
    }),
    { name: 'tibb-e-desi-cart' }
  )
);

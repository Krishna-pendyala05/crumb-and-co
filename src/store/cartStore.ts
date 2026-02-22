import { create } from 'zustand';

interface CartState {
  items: number;
  isAnimating: boolean;
  addItem: () => void;
  resetAnimation: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: 0,
  isAnimating: false,
  addItem: () => set((state) => ({ items: state.items + 1, isAnimating: true })),
  resetAnimation: () => set({ isAnimating: false }),
}));

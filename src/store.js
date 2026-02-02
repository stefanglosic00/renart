import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      
      // Cart Actions
      addToCart: (product, size, price) => set((state) => {
        const cartId = `${product.id}-${size}`;
        const exists = state.cart.find(item => item.cartId === cartId);
        if (exists) {
          return {
            cart: state.cart.map(item => 
              item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
            )
          };
        }
        return { cart: [...state.cart, { ...product, size, price, quantity: 1, cartId }] };
      }),

      removeFromCart: (cartId) => set((state) => ({
        cart: state.cart.filter(item => item.cartId !== cartId)
      })),

      // Wishlist Actions
      toggleWishlist: (product) => set((state) => {
        const isFavorite = state.wishlist.find(item => item.id === product.id);
        if (isFavorite) {
          return { wishlist: state.wishlist.filter(item => item.id !== product.id) };
        }
        return { wishlist: [...state.wishlist, product] };
      }),
    }),
    {
      name: 'iflori-storage', // key in localStorage
    }
  )
);

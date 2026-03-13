import React, { createContext, useState, ReactNode } from 'react';
import { CartItem, Product } from './types';

type ShopContextType = {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  profile: { name: string; email: string };
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
  updateProfile: (name: string, email: string) => void;
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const sampleProducts: Product[] = [
    { id: '1', name: 'Widget A', price: 19.99 },
    { id: '2', name: 'Gadget B', price: 29.99 },
    { id: '3', name: 'Thingamajig C', price: 9.99 },
  ];

  const [products] = useState<Product[]>(sampleProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [profile, setProfile] = useState({ name: 'User Name', email: 'user@example.com' });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const addToWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist(prev => prev.filter(p => p.id !== id));
  };

  const updateProfile = (name: string, email: string) => {
    setProfile({ name, email });
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        profile,
        addToCart,
        removeFromCart,
        addToWishlist,
        removeFromWishlist,
        updateProfile,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const ctx = React.useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within a ShopProvider');
  return ctx;
};

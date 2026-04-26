import React, { createContext, useContext, useState } from 'react';
import { Product } from '../data';

type User = { name: string; email: string } | null;

interface StoreContextType {
  user: User;
  setUser: (user: User) => void;
  cart: Product[];
  addToCart: (item: Product) => void;
  removeFromCart: (index: number) => void;
  isSignInOpen: boolean;
  setSignInOpen: (isOpen: boolean) => void;
  isCartOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [isSignInOpen, setSignInOpen] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);

  const addToCart = (item: Product) => setCart(prev => [...prev, item]);
  const removeFromCart = (index: number) => setCart(prev => prev.filter((_, i) => i !== index));

  return (
    <StoreContext.Provider value={{ user, setUser, cart, addToCart, removeFromCart, isSignInOpen, setSignInOpen, isCartOpen, setCartOpen }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};

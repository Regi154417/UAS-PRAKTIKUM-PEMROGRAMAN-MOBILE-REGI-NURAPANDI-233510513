import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const addItem = (product) => {
    setWishlist((prev) => (prev.find((p) => p.id === product.id) ? prev : [...prev, product]));
  };

  const removeItem = (id) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };

  const isInWishlist = (id) => wishlist.some((p) => p.id === id);

  const toggleItem = (product) => {
    isInWishlist(product.id) ? removeItem(product.id) : addItem(product);
  };

  return (
    <CartContext.Provider value={{ wishlist, addItem, removeItem, isInWishlist, toggleItem }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const readStoredList = (key) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    localStorage.removeItem(key)
    return []
  }
}

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    return readStoredList('shabil_cart');
  });

  const [wishlist, setWishlist] = useState(() => {
    return readStoredList('shabil_wishlist');
  });

  useEffect(() => {
    localStorage.setItem('shabil_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('shabil_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product, variant, quantity, variantPrice, selectedColor, selectedSize) => {
    setCart(prevCart => {
      const sizes = variant.sizes ? variant.sizes.split(',').map(s => s.trim()) : []
      const size = selectedSize || sizes[0] || ''
      const sizeIndex = sizes.indexOf(size)
      const available = Number(variant.stocks?.[sizeIndex] ?? Number.MAX_SAFE_INTEGER)
      const existingItemIndex = prevCart.findIndex(
        item => item.id === product.id && item.variantId === variant.id && item.selectedColor === selectedColor && item.selectedSize === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        if (newCart[existingItemIndex].quantity >= available) return prevCart
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex],
          quantity: Math.min(available, newCart[existingItemIndex].quantity + quantity)
        };
        return newCart;
      }

      if (available <= 0) return prevCart

      return [...prevCart, { 
        ...product, 
        variantId: variant.id, 
        selectedSize: size,
        selectedColor: selectedColor, 
        quantity: Math.min(available, quantity),
        price: variantPrice || variant.prices?.[0],
        shippingTime: product.shippingTime
      }];
    });
  };

  const removeFromCart = (id, variantId, selectedColor, selectedSize) => {
    setCart(prevCart => prevCart.filter(item => !(item.id === id && item.variantId === variantId && (selectedColor === undefined || item.selectedColor === selectedColor) && (selectedSize === undefined || item.selectedSize === selectedSize))));
  };

  const updateQuantity = (id, variantId, delta, selectedColor, selectedSize) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === id && item.variantId === variantId && (selectedColor === undefined || item.selectedColor === selectedColor) && (selectedSize === undefined || item.selectedSize === selectedSize)) {
        const variant = item.variants?.find((entry) => entry.id === item.variantId && entry.color === item.selectedColor)
        const sizeIndex = variant?.sizes.split(',').map((size) => size.trim()).indexOf(item.selectedSize) ?? -1
        const maxQuantity = Number(variant?.stocks?.[sizeIndex] ?? Number.MAX_SAFE_INTEGER)
        return { ...item, quantity: Math.min(maxQuantity, Math.max(1, item.quantity + delta)) };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => wishlist.some(p => p.id === productId);

  return (
    <CartContext.Provider value={{ 
      cart, 
      wishlist, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      toggleWishlist, 
      isInWishlist 
    }}>
      {children}
    </CartContext.Provider>
  );
};

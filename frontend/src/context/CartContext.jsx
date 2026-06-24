import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({
    items: [],
    totalPrice: 0
  });

  const addToCart = (plant) => {
    setCart(prev => {
      const existingItem = prev.items.find(item => item._id === plant._id);
      
      if (existingItem) {
        return {
          ...prev,
          items: prev.items.map(item =>
            item._id === plant._id ? { ...item, quantity: item.quantity + 1 } : item
          ),
          totalPrice: prev.totalPrice + plant.price
        };
      }
      
      return {
        items: [...prev.items, { ...plant, quantity: 1 }],
        totalPrice: prev.totalPrice + plant.price
      };
    });
  };

  const removeFromCart = (plantId) => {
    setCart(prev => {
      const item = prev.items.find(item => item._id === plantId);
      return {
        items: prev.items.filter(item => item._id !== plantId),
        totalPrice: prev.totalPrice - (item.price * item.quantity)
      };
    });
  };

  const updateQuantity = (plantId, quantity) => {
    setCart(prev => {
      const item = prev.items.find(item => item._id === plantId);
      const difference = (quantity - item.quantity) * item.price;
      
      return {
        items: prev.items.map(item =>
          item._id === plantId ? { ...item, quantity } : item
        ),
        totalPrice: prev.totalPrice + difference
      };
    });
  };

  const clearCart = () => {
    setCart({ items: [], totalPrice: 0 });
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      itemCount: cart.items.length
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

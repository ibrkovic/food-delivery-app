import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Učitaj košaricu iz localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('foodDeliveryCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Spremi košaricu u localStorage kad se promijeni
  useEffect(() => {
    localStorage.setItem('foodDeliveryCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (food, restaurantId, restaurantName) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.food.id === food.id && item.restaurantId === restaurantId
      );

      if (existingItem) {
        return prevItems.map(item =>
          item.food.id === food.id && item.restaurantId === restaurantId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, {
          food,
          restaurantId,
          restaurantName,
          quantity: 1
        }];
      }
    });
  };

  const removeFromCart = (foodId, restaurantId) => {
    setCartItems(prevItems => 
      prevItems.filter(item => 
        !(item.food.id === foodId && item.restaurantId === restaurantId)
      )
    );
  };

  const updateQuantity = (foodId, restaurantId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(foodId, restaurantId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.food.id === foodId && item.restaurantId === restaurantId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.food.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};
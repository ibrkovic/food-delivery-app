import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [allOrders, setAllOrders] = useState([]);
  const { currentUser } = useAuth();

  // Učitaj sve narudžbe iz localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('foodDeliveryOrders');
    if (savedOrders) {
      setAllOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Spremi narudžbe u localStorage kad se promijene
  useEffect(() => {
    localStorage.setItem('foodDeliveryOrders', JSON.stringify(allOrders));
  }, [allOrders]);

  const addOrder = (orderData) => {
    const newOrder = {
      id: Date.now().toString(),
      userId: currentUser.id,
      ...orderData,
      status: 'delivered',
      createdAt: new Date().toISOString()
    };
    
    setAllOrders(prev => [...prev, newOrder]);
    
    // Ažuriraj i userovu listu narudžbi u AuthContextu
    const users = JSON.parse(localStorage.getItem('foodAppUsers') || '[]');
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
      users[userIndex].orders = [...(users[userIndex].orders || []), newOrder.id];
      localStorage.setItem('foodAppUsers', JSON.stringify(users));
    }
    
    return newOrder.id;
  };

  const getUserOrders = () => {
    if (!currentUser) return [];
    return allOrders.filter(order => order.userId === currentUser.id);
  };

  const getOrderById = (orderId) => {
    return allOrders.find(order => order.id === orderId);
  };

  return (
    <OrderContext.Provider value={{
      allOrders,
      addOrder,
      getUserOrders,
      getOrderById
    }}>
      {children}
    </OrderContext.Provider>
  );
};
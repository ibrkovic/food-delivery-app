import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('foodAppUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    if (!email || password.length < 4) {
      return false;
    }
    
    const users = JSON.parse(localStorage.getItem('foodAppUsers') || '[]');
    let user = users.find(u => u.email === email);
    
    if (!user) {
      user = {
        id: Date.now().toString(),
        email: email,
        name: email.split('@')[0],
        orders: []
      };
      users.push(user);
      localStorage.setItem('foodAppUsers', JSON.stringify(users));
    }
    
    setCurrentUser(user);
    localStorage.setItem('foodAppUser', JSON.stringify(user));
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('foodAppUser');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
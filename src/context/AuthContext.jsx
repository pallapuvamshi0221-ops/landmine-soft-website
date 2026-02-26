import React, { createContext, useState, useContext } from 'react';

// Placeholder auth context – can be removed when using a provider like Auth0/Firebase
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (credentials) => {
    // call API to authenticate, store token, setUser
    console.log('login', credentials);
    setUser({ email: credentials.email });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

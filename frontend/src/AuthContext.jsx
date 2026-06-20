import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [userName, setUserName] = useState(sessionStorage.getItem('user-name') || '');

  const setToken = (token) => {
    sessionStorage.setItem('auth-token', token);
  };

  const login = (name, token) => {
    sessionStorage.setItem('user-name', name);
    setToken(token);
    setUserName(name);
  };

  const logout = () => {
    sessionStorage.removeItem('auth-token');
    sessionStorage.removeItem('user-name');
    setUserName('');
  };

  const isLoggedIn = !!userName;

  return (
    <AuthContext.Provider value={{ userName, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

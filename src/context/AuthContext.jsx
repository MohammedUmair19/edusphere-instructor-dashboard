import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const localSession = localStorage.getItem('edusphere_session');
    const sessionSession = sessionStorage.getItem('edusphere_session');
    if (localSession === 'INS-847291' || sessionSession === 'INS-847291') {
      setIsAuthenticated(true);
    }
    setAuthLoading(false);
  }, []);

  const login = useCallback((id, password, rememberMe) => {
    return new Promise((resolve) => {
      setAuthError('');
      
      if (id === 'INS-847291' && password === 'edusphere123') {
        setTimeout(() => {
          setIsAuthenticated(true);
          if (rememberMe) {
            localStorage.setItem('edusphere_session', id);
          } else {
            sessionStorage.setItem('edusphere_session', id);
          }
          resolve(true);
        }, 1000);
      } else {
        setTimeout(() => {
          setAuthError('Invalid Login ID or Password. Please try again.');
          resolve(false);
        }, 1000);
      }
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('edusphere_session');
    sessionStorage.removeItem('edusphere_session');
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      authLoading,
      authError,
      login,
      logout,
      setAuthError
    }}>
      {children}
    </AuthContext.Provider>
  );
};

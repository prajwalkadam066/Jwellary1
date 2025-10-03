// Legacy Auth0 context - now redirects to NewAuthContext for server-side OAuth
// This file is kept for compatibility but should not be used

import React from 'react';

// This is a placeholder - use NewAuthContext instead
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

export const useAuthContext = () => {
  throw new Error('Auth0 has been removed. Use useAuth from NewAuthContext instead.');
};
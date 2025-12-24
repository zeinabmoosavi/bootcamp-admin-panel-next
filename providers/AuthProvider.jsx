
import { createContext, useMemo, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("token");
      const storedUsername = localStorage.getItem("username");

      if (storedToken) {
        setToken(storedToken);
      }
      if (storedUsername) {
        setCurrentUser({ username: storedUsername });
      }
    }
  }, []); 
  const login = (jwt, username) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("token", jwt);
      localStorage.setItem("username", username);
    }
    setToken(jwt);
    setCurrentUser({ username });
  };

  const logout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
    }
    setToken(null);
    setCurrentUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      currentUser,
      isAuthenticated: !!token,
      login,
      logout,
    }),
    [token, currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
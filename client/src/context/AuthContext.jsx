import { createContext, useContext, useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const login = (userData, token) => {
    localStorage.setItem("bugzappToken", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("bugzappToken");
    setUser(null);
  };

  const loadCurrentUser = async () => {
    try {
      const token = localStorage.getItem("bugzappToken");

      if (!token) {
        setAuthLoading(false);
        return;
      }

      const response = await axiosInstance.get("/auth/me");
      setUser(response.data.user);
    } catch (error) {
      localStorage.removeItem("bugzappToken");
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    loadCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        authLoading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin"
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
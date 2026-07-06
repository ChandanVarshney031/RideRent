import React, { createContext, useState, useEffect } from "react";
import API from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserSession = async () => {
      const token = localStorage.getItem("riderent_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await API.get("/auth/me");
        setCurrentUser(response.data.user);
      } catch (error) {
        console.error("Token verification failed:", error);
        localStorage.removeItem("riderent_token");
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkUserSession();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await API.post("/auth/login", { email, password });
      const { token, user } = response.data;
      localStorage.setItem("riderent_token", token);
      setCurrentUser(user);
      return user;
    } catch (error) {
      const msg = error.response?.data?.message || "Login failed.";
      throw new Error(msg);
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await API.post("/auth/register", { name, email, password });
      const { token, user } = response.data;
      localStorage.setItem("riderent_token", token);
      setCurrentUser(user);
      return user;
    } catch (error) {
      const msg = error.response?.data?.message || "Registration failed.";
      throw new Error(msg);
    }
  };

  const logout = () => {
    localStorage.removeItem("riderent_token");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

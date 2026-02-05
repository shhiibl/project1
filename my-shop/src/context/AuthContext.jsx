import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../config";

const AuthContext = createContext(null);

// ✅ SINGLE custom hook (ONLY ONE)
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Register
  const register = async (name, email, password) => {
    try {
      const { data: existingUsers } = await axios.get(
        `${API_URL}/users?email=${email}`
      );

      if (existingUsers.length > 0) {
        throw new Error("User already exists");
      }

      const newUser = {
        name,
        email,
        password,
        wishlist: [],
        cart: [],
      };

      const { data: createdUser } = await axios.post(
        `${API_URL}/users`,
        newUser
      );

      localStorage.setItem("user", JSON.stringify(createdUser));
      setUser(createdUser);
      return createdUser;
    } catch (err) {
      console.error("Error registering user:", err);
      throw err;
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const { data: users } = await axios.get(
        `${API_URL}/users?email=${email}&password=${password}`
      );

      if (users.length === 0) throw new Error("Invalid credentials");

      const existing = users[0];
      localStorage.setItem("user", JSON.stringify(existing));
      setUser(existing);
      return existing;
    } catch (err) {
      console.error("Login failed:", err);
      throw err;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem("wishlist");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

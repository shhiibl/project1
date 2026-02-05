import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";
import { API_URL } from "../config";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user, setUser } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        if (user && user.id) {
          const res = await axios.get(`${API_URL}/users/${user.id}`);
          setWishlist(res.data.wishlist || []);
        } else {
          const local = localStorage.getItem("wishlist");
          setWishlist(local ? JSON.parse(local) : []);
        }
      } catch (err) {
        console.error("Error loading wishlist:", err);
        setWishlist([]);
      }
    };

    loadWishlist();
  }, [user]);

  const persistWishlist = async (newWishlist) => {
    setWishlist(newWishlist);
    localStorage.setItem("wishlist", JSON.stringify(newWishlist));

    if (user && user.id) {
      try {
        const res = await axios.patch(`${API_URL}/users/${user.id}`, {
          wishlist: newWishlist,
        });
        setUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
      } catch (err) {
        console.error("Error saving wishlist to server:", err);
      }
    }
  };

  const addToWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev;
      const newWishlist = [...prev, product];
      persistWishlist(newWishlist);
      return newWishlist;
    });
  };

  const removeFromWishlist = (id) => {
    const newWishlist = wishlist.filter((p) => p.id !== id);
    persistWishlist(newWishlist);
  };

  const clearWishlist = () => persistWishlist([]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";
import { toast } from "react-toastify";
import { API_URL } from "../config";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, setUser } = useAuth();
  const [cart, setCart] = useState([]);

  
  useEffect(() => {
    const loadCart = async () => {
      try {
        if (user && user.id) {
          const res = await fetch(`${API_URL}/users/${user.id}`);
          const userCart = res.data.cart || [];
          setCart(userCart);
          localStorage.setItem("cart", JSON.stringify(userCart));
        } else {
          const local = localStorage.getItem("cart");
          setCart(local ? JSON.parse(local) : []);
        }
      } catch (err) {
        console.error("Error loading cart:", err);
        setCart([]);
      }
    };

    loadCart();
  }, [user]);


  const persistCart = async (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));

    if (user && user.id) {
      try {
        const res = await axios.patch(`${API_URL}/users/${user.id}`, {
          cart: newCart,
        });
        setUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
      } catch (err) {
        console.error("Error saving cart to server:", err);
      }
    }
  };

  
  const addToCart = (product) => {
    // const exists = cart.find((p) => p.id === product.id);

    // if (exists) {
    //   toast.info("This item is already in your cart!", {
    //     position: "top-center",
    //     theme: "colored",
    //     autoClose: 1200,
    //     hideProgressBar: true,
    //   });
    //   return;
    // }

    const newCart = [...cart, { ...product, quantity: product.quantity || 1 }];
    persistCart(newCart);

    toast.success("Added to cart!", {
      position: "top-center",
      theme: "colored",
      autoClose: 1200,
      hideProgressBar: true,
    });
  };

  const increaseQty = (id) => {
    const newCart = cart.map((p) =>
      p.id === id ? { ...p, quantity: (p.quantity || 1) + 1 } : p
    );
    persistCart(newCart);
  };


  const decreaseQty = (id) => {
    const newCart = cart
      .map((p) =>
        p.id === id && p.quantity > 1 ? { ...p, quantity: p.quantity - 1 } : p
      )
      .filter((p) => p.quantity > 0);

    persistCart(newCart);
  };


  const removeFromCart = (id) => {
    const newCart = cart.filter((p) => p.id !== id);
    persistCart(newCart);
  };


  const clearCart = () => persistCart([]);

  const total = cart.reduce(
    (sum, p) => sum + p.price * (p.quantity || 1),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQty,
        decreaseQty,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);


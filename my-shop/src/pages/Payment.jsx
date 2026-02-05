import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../config";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const total = location.state?.total || 0;

  const [method, setMethod] = useState("credit");
  const [loading, setLoading] = useState(false);

  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please log in before making a payment.");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setLoading(true);

    try {
      // simulate payment gateway delay
      await new Promise((res) => setTimeout(res, 1200));

      const order = {
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        items: cart,
        total: total,
        paymentMethod: method,
        date: new Date().toISOString(),
        status: "Processing",
      };

      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });

      if (!response.ok) throw new Error("Failed to place order");

      // Clear cart in both context & local storage
      clearCart();
      localStorage.removeItem("cart");

      alert("Payment successful! 🎉 Your order has been placed.");

      navigate("/orders");
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong while processing your payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-16 max-w-lg mx-auto px-6">
      <h1 className="text-3xl font-semibold mb-8 text-gray-800 text-center">
        Payment
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 space-y-6">
        <div className="border-b pb-4">
          <h2 className="text-lg font-medium text-gray-700">
            Amount to Pay
          </h2>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            ₹{total.toLocaleString()}
          </p>
        </div>

        <form onSubmit={handlePayment} className="space-y-6">
          <div>
            <h3 className="text-gray-700 font-medium mb-2">
              Select Payment Method
            </h3>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="method"
                  value="credit"
                  checked={method === "credit"}
                  onChange={() => setMethod("credit")}
                  className="accent-gray-800"
                />
                Credit / Debit Card
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="method"
                  value="upi"
                  checked={method === "upi"}
                  onChange={() => setMethod("upi")}
                  className="accent-gray-800"
                />
                UPI / Google Pay
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="method"
                  value="cod"
                  checked={method === "cod"}
                  onChange={() => setMethod("cod")}
                  className="accent-gray-800"
                />
                Cash on Delivery
              </label>
            </div>
          </div>

          {method === "credit" && (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Cardholder Name"
                className="w-full border rounded-md p-3"
                required
              />
              <input
                type="text"
                placeholder="Card Number"
                maxLength="16"
                className="w-full border rounded-md p-3"
                required
              />
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-1/2 border rounded-md p-3"
                  required
                />
                <input
                  type="password"
                  placeholder="CVV"
                  maxLength="3"
                  className="w-1/2 border rounded-md p-3"
                  required
                />
              </div>
            </div>
          )}
          
          {method === "upi" && (
            <input
              type="text"
              placeholder="Enter your UPI ID (e.g., john@upi)"
              className="w-full border rounded-md p-3"
              required
            />
          )}

          {method === "cod" && (
            <p className="text-gray-600 text-sm">
              You’ll pay the total amount in cash when your order is delivered.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white py-3 rounded-md hover:bg-gray-700 transition disabled:opacity-50"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </form>
      </div>
    </div>
  );
}

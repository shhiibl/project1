import React from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, total } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="pt-28 pb-16 max-w-5xl mx-auto px-6">
      <h1 className="text-3xl font-semibold mb-8 text-gray-800">Your Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center text-gray-600">
          <p>Your cart is empty.</p>
          <Link
            to="/product"
            className="text-gray-800 underline hover:text-gray-500"
          >
            Go Shopping →
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y mb-8">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center py-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div>
                    <h2 className="font-semibold text-gray-900">{item.name}</h2>
                    <p className="text-sm text-gray-500">{item.brand}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 border rounded-md hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="font-medium">{item.quantity || 1}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 border rounded-md hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  {/* rates */}
                  <p className="font-medium text-gray-800">
                    ₹{(item.price * (item.quantity || 1)).toLocaleString()}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 hover:text-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center border-t pt-6">
            <span className="text-lg font-semibold text-gray-800">
              Total: ₹{total.toLocaleString()}
            </span>
            <button
              onClick={handleCheckout}
              className="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

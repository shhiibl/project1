import React from "react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0)
    return (
      <div className="pt-24 text-center">
        <h2 className="text-2xl font-semibold mb-4">Your Wishlist is Empty</h2>
        <Link to="/product" className="text-gray-600 hover:text-gray-800">
          Browse Products →
        </Link>
      </div>
    );

  return (
    <div className="pt-24 max-w-5xl mx-auto px-6">
      <h1 className="text-3xl font-semibold mb-8">Your Wishlist</h1>

      {wishlist.map((p) => (
        <div
          key={p.id}
          className="flex items-center justify-between mb-6 border-b pb-4"
        >
          <div className="flex items-center gap-4">
            <img
              src={p.image}
              alt={p.name}
              className="w-20 h-20 rounded-md object-cover"
            />
            <div>
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-gray-600 text-sm">{p.brand}</p>
              <p className="text-gray-800 font-medium">₹{p.price.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => addToCart(p)}
              className="text-sm text-blue-600 hover:underline"
            >
              Add to Cart
            </button>
            <button
              onClick={() => removeFromWishlist(p.id)}
              className="text-sm text-red-500 hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

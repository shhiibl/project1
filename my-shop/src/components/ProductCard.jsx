import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { Heart } from "lucide-react";

export default function ProductCard({
  id,
  name,
  brand,
  price,
  description,
  rating,
  image,
}) {
  const { addToCart, cart } = useCart();
  const { addToWishlist, wishlist, removeFromWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const isWishlisted = wishlist.some((item) => item.id === id);
  const isInCart = cart.some((item) => item.id === id);

  const handleAddToCart = (e) => {
    e.stopPropagation(); 
    e.preventDefault();
    if (!user) return navigate("/login");
    if (!isInCart) addToCart({ id, name, brand, price, image, rating, description });
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation(); 
    e.preventDefault();
    if (!user) return navigate("/login");

    if (isWishlisted) removeFromWishlist(id);
    else addToWishlist({ id, name, brand, price, image, rating, description });
  };

  return (
    <div className="relative border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white">
    
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-md rounded-full p-2 shadow hover:scale-105 transition"
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
      >
        <Heart
          size={18}
          className={`transition ${
            isWishlisted
              ? "text-red-500 fill-red-500"
              : "text-gray-600 hover:text-red-400"
          }`}
        />
      </button>

      
      <Link to={`/product/${id}`} className="block group cursor-pointer">
        <div className="relative overflow-hidden rounded-md mb-3">
          <img
            src={image}
            alt={name}
            className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1"
          />
        </div>

        <h3 className="font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500 mb-2">{brand}</p>
        <p className="text-gray-500 text-sm mb-2 line-clamp-2">{description}</p>

        
        <div className="flex mb-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>

        <span className="text-gray-900 font-semibold">
          ₹{price.toLocaleString()}
        </span>
      </Link>

      {/* cart button */}
      <button
        type="button"
        className="w-full mt-2 bg-black text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg hover:bg-gray-900 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
        onClick={handleAddToCart}
      >
        <span>Add to Cart</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      </button>

    </div>
  );
}
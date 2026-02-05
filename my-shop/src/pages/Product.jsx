import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { API_URL } from "../config";

export default function Product() {
  const { id } = useParams();
  const { addToCart, cart } = useCart();
  const { addToWishlist, wishlist, removeFromWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  // PRODUCT FETCH
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_URL}/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const isInCart = cart.some((item) => item.id === Number(id));
  const isWishlisted = wishlist.some((item) => item.id === Number(id));

  // ADD TO CART
  const handleAddToCart = () => {
    if (!user) return navigate("/login");

    // if (isInCart) {
    //   toast.info("Item is already in your cart!", { autoClose: 1500 });
    //   return;
    // }

    addToCart({ ...product, quantity });
    toast.success("Added to cart!", { autoClose: 1200 });
  };

  // ADD / REMOVE WISHLIST
  const handleWishlistToggle = () => {
    if (!user) return navigate("/login");

    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast.info("Removed from wishlist");
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist!");
    }
  };

  if (loading)
    return (
      <div className="pt-32 text-center text-gray-600 text-lg animate-pulse">
        Loading product details...
      </div>
    );

  if (error || !product)
    return (
      <div className="pt-32 text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Product not found
        </h1>
        <Link to="/product" className="text-gray-600 hover:text-gray-800">
          ← Back to Products
        </Link>
      </div>
    );

  return (
    <div className="pt-24 max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* IMAGE */}
        <div className="overflow-hidden rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-lg shadow-md w-full object-cover transform hover:rotate-1 hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-semibold mb-2 text-gray-900">
            {product.name}
          </h1>

          <p className="text-sm text-gray-500 mb-4">{product.brand}</p>

          {/* Rating */}
          <div className="flex mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={
                  i < Math.floor(product.rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }
              >
                ★
              </span>
            ))}
          </div>

          <p className="text-lg font-semibold mb-6">
            ₹{product.price.toLocaleString()}
          </p>

          <p className="text-gray-700 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* SHOW QUANTITY ONLY IF IN CART */}
          {isInCart && (
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1 border rounded text-lg font-semibold hover:bg-gray-100"
              >
                −
              </button>
              <span className="text-lg font-medium w-6 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 border rounded text-lg font-semibold hover:bg-gray-100"
              >
                +
              </button>
            </div>
          )}

          <div className="flex gap-3">
            {/* ADD TO CART */}
            <button
              onClick={handleAddToCart}
              className={`px-6 py-3 rounded-md text-white transition ${
                isInCart
                  ? "bg-gray-600 cursor-default"
                  : "bg-gray-900 hover:bg-gray-700"
              }`}
            >
              {isInCart ? "Added to Cart ✓" : "Add to Cart"}
            </button>

            {/* WISHLIST */}
            <button
              onClick={handleWishlistToggle}
              className={`px-6 py-3 rounded-md border transition ${
                isWishlisted
                  ? "bg-gray-200 text-red-500 border-gray-300"
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200"
              }`}
            >
              ♥ {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
            </button>
          </div>

          <div className="mt-8">
            <Link
              to="/product"
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

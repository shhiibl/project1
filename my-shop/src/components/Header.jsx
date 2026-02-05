import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Heart, ShoppingCart, Menu, X, Truck } from "lucide-react"; 

export default function Header() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    localStorage.clear();
    navigate("/");
    setMobileMenuOpen(false);
  };

  const handleLinkClick = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md border-b border-gray-200 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo text */}
        <Link
          to="/"
          onClick={handleLinkClick}
          style={{
            fontFamily: "'Sedgwick Ave Display', cursive",
            fontSize: "2rem",
            letterSpacing: "1px",
            textShadow: "1px 1px 4px rgba(0,0,0,0.25)",
          }}
          className="text-gray-900 hover:text-gray-700 transition-colors select-none"
        >
          SneakTheory
        </Link>

        {/* menu bar to make responsive*/}
        <button
          className="md:hidden text-gray-800"
          aria-label="Open menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-800 items-center">
          <li>
            <Link to="/" className="hover:text-gray-500 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/product"
              className="hover:text-gray-500 transition-colors"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-gray-500 transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>

       
        <div className="hidden md:flex items-center gap-5 text-gray-700 relative">
          {/* wish */}
          <div className="relative">
            <Link
              to="/wishlist"
              className="hover:text-gray-900 transition flex items-center"
              title="Wishlist"
            >
              <Heart size={22} strokeWidth={1.8} />
            </Link>
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                {wishlist.length}
              </span>
            )}
          </div>

          {/* Cart */}
          <div className="relative">
            <Link
              to="/cart"
              className="hover:text-gray-900 transition flex items-center"
              title="Cart"
            >
              <ShoppingCart size={22} strokeWidth={1.8} />
            </Link>
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </div>

          {/* Orders */}
          <div className="relative">
            <Link
              to="/orders"
              className="hover:text-gray-900 transition flex items-center"
              title="Orders"
            >
              <Truck size={22} strokeWidth={1.8} />
            </Link>
          </div>

          {/* User name */}
          {user ? (
            <>
              <span className="font-medium text-sm">Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-900 text-sm transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="text-gray-600 hover:text-gray-900 text-sm transition"
            >
              Login
            </Link>
          )}
        </div>
      </nav>

      {/* Mobilemenu bar */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md border-b border-gray-200 px-6 py-4 pt-2 space-y-3">
          <ul className="flex flex-col gap-4 text-gray-800 text-base font-medium py-2">
            <li>
              <Link to="/" className="block py-1" onClick={handleLinkClick}>
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/product"
                className="block py-1"
                onClick={handleLinkClick}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="block py-1"
                onClick={handleLinkClick}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="flex gap-5 items-center pt-1">
            
            <Link
              to="/wishlist"
              onClick={handleLinkClick}
              className="hover:text-gray-900 transition flex items-center relative"
              title="Wishlist"
            >
              <Heart size={22} strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

           
            <Link
              to="/cart"
              onClick={handleLinkClick}
              className="hover:text-gray-900 transition flex items-center relative"
              title="Cart"
            >
              <ShoppingCart size={22} strokeWidth={1.8} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

            
            <Link
              to="/orders"
              onClick={handleLinkClick}
              className="hover:text-gray-900 transition flex items-center"
              title="Orders"
            >
              <Truck size={22} strokeWidth={1.8} />
            </Link>

          
            {user ? (
              <>
                <span className="font-medium text-sm pl-2">Hi, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-gray-900 text-sm transition pl-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={handleLinkClick}
                className="text-gray-600 hover:text-gray-900 text-sm transition pl-2"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

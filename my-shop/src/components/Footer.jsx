import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">SneakTheory</h3>
          <p className="text-sm leading-relaxed">
            Redefining sneaker culture with a curated selection of premium
            designs from the world’s most iconic brands. Style, comfort, and
            exclusivity — all in one place.
          </p>
        </div>

      
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/product" className="hover:text-white transition">
                Products
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-white transition">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white transition">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact details */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@sneaktheory.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Kochi, Kerala</li>
          </ul>
        </div>

       <div>
        <h1>

          STAY CONNECTED WITH US
        </h1>

        
       </div>

      </div>

      <div className="text-center text-xs text-gray-500 mt-10 border-t border-gray-800 pt-6">
        © {new Date().getFullYear()} SneakTheory. All rights reserved.
      </div>
    </footer>
  );
}

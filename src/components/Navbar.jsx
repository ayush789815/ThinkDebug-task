import React from "react";
import logo from "../assets/logo.png";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar({ onSearchChange, onCartClick }) {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const scrollToWishlist = () => {
    const section = document.getElementById("wishlist-section");
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="w-full border-b h-15 border-gray-300 flex items-center justify-center bg-white shadow-sm">
      {/* Centered Container */}
      <div className="max-w-7xl mx-auto  flex justify-between gap-24 b-black">
        
        {/* Logo */}
        <img 
          src={logo} 
          alt="logo" 
          className="w-36 cursor-pointer"
        />

        {/* Search Bar */}
        <input
          type="text"
          className="flex-1 w-3xl border border-gray-300 px-4 py-3 rounded-lg outline-none focus:border-orange-500 transition"
          placeholder="Search for Products, Brands and More"
          onChange={(e) =>
            onSearchChange && onSearchChange(e.target.value)
          }
        />

        {/* Right Section */}
        <div className="flex items-center gap-8">
          
          {/* User */}
          <span className="cursor-pointer text-sm font-medium hover:text-orange-500 transition">
            Tim ▼
          </span>

          {/* Wishlist */}
          <button
            onClick={scrollToWishlist}
            className="relative cursor-pointer text-sm font-medium hover:text-orange-500 transition"
          >
            ❤️ Wishlist
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={onCartClick}
            className="relative cursor-pointer text-sm font-medium hover:text-orange-500 transition"
          >
            🛒 Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
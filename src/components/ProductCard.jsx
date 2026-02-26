import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductCard = ({ product }) => {
  const { addToCart, cartItems, updateQuantity } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  const cartItem = cartItems.find((item) => item.id === product.id);
  const isInCart = !!cartItem;
  const wishListed = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (isInCart) {
      return;
    }
    addToCart({ ...product, quantity: 1 });
    setQuantity(1);
  };

  const handleQuantityChange = (value) => {
    setQuantity(value);
    if (isInCart) {
      updateQuantity(product.id, value);
    }
  };

  const toggleWishlist = () => {
    if (wishListed) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="relative rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      {/* Wishlist Heart */}
      <button
        onClick={toggleWishlist}
        className="absolute right-3 top-3 text-2xl transition-colors"
      >
        {wishListed ? (
          <span className="text-red-500">❤️</span>
        ) : (
          <span className="text-gray-300 hover:text-red-500">🤍</span>
        )}
      </button>

      {/* Product Image */}
      <div className="mb-4 h-48 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-2"
        />
      </div>

      {/* Product Title */}
      <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-gray-900">
        {product.title}
      </h3>

      {/* Price */}
      <p className="mb-2 text-lg font-bold text-orange-500">From ${product.price}</p>

      {/* Quantity Selector (if in cart) */}
      {isInCart ? (
        <div className="mb-3 flex items-center justify-between rounded-lg bg-orange-500 px-3 py-2">
          <button
            onClick={() => handleQuantityChange(Math.max(1, cartItem.quantity - 1))}
            className="text-white hover:text-gray-200"
          >
            −
          </button>
          <span className="text-white font-semibold">{cartItem.quantity}</span>
          <button
            onClick={() => handleQuantityChange(cartItem.quantity + 1)}
            className="text-white hover:text-gray-200"
          >
            +
          </button>
          <span className="ml-auto text-xs text-white font-semibold">
            ✓ Added To Cart
          </span>
        </div>
      ) : (
        <button
          onClick={handleAddToCart}
          className="w-full rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-orange-600"
        >
          🛒 ADD TO CART
        </button>
      )}
    </div>
  );
};

export default ProductCard;

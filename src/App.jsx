import React, { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import CartModal from "./components/modals/CartModal";
import Footer from "./components/Footer";

function App() {
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen flex flex-col gap-2 pt-2">
          <Navbar 
            onSearchChange={setSearchTerm}
            onCartClick={() => setCartModalOpen(true)}
          />
          <main >
            <HomePage searchTerm={searchTerm} />
          </main>
          <CartModal 
            isOpen={cartModalOpen}
            onClose={() => setCartModalOpen(false)}
          />
          <Footer />
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;

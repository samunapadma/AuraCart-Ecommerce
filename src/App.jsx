
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import NotFound from "./pages/NotFound";

import { CartProvider, useCart } from "./context/CartContext";

function StoreApp() {
  const {
    cart,
    wishlist,
    cartCount,
    addToCart,
    increase,
    decrease,
    remove,
    addToWishlist,
    removeWishlist
  } = useCart();

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} />}
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increase={increase}
              decrease={decrease}
              remove={remove}
            />
          }
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              addToCart={addToCart}
              removeWishlist={removeWishlist}
            />
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

function App() {
  return (
    <CartProvider>
      <StoreApp />
    </CartProvider>
  );
}

export default App;

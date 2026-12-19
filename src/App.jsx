
import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  addToCart,
  decreaseQuantity,
  removeFromCart
} from "./redux/cartSlice";

import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import Drinks from "./Drinks.jsx";
import Cart from "./Cart.jsx";

import "./App.css";

function App() {
  const [page, setPage] = React.useState("home");

  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Add product to cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  // Decrease product quantity
  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  // Remove product from cart
  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.info("Product removed from cart");
  };

  const navigation = [
    ["home", "Home"],
    ["veg", "Vegetables"],
    ["nonveg", "Non-Veg"],
    ["drinks", "Drinks"]
  ];

  return (
    <div className="app-shell">

      <ToastContainer
        position="top-right"
        autoClose={1800}
      />

      {/* HEADER */}
      <header className="site-header">

        <button
          className="brand"
          onClick={() => setPage("home")}
          aria-label="QuickBasket home"
        >
          <span className="brand-mark">Q</span>

          <span>
            quick<span>basket</span>
            <small>FRESHNESS, MADE EASY</small>
          </span>
        </button>

        {/* NAVIGATION */}
        <nav className="main-nav" aria-label="Main navigation">

          {navigation.map(([key, label]) => (
            <button
              key={key}
              className={
                page === key
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => setPage(key)}
            >
              {label}
            </button>
          ))}

        </nav>

        {/* CART BUTTON */}
        <button
          className="header-cart"
          onClick={() => setPage("cart")}
        >
          <span className="cart-icon">🛒</span>
          <span>My Cart</span>
          <b>{totalItems}</b>
        </button>

      </header>

      {/* PAGE CONTENT */}
      <main className="page-content">

        {page === "home" && (
          <Home setPage={setPage} />
        )}

        {page === "veg" && (
          <Veg
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            setPage={setPage}
          />
        )}

        {page === "nonveg" && (
          <NonVeg
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            setPage={setPage}
          />
        )}

        {page === "drinks" && (
          <Drinks
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            setPage={setPage}
          />
        )}

        {page === "cart" && (
          <Cart
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            removeFromCart={handleRemove}
            setPage={setPage}
            totalAmount={totalAmount}
          />
        )}

      </main>

    </div>
  );
}

export default App;

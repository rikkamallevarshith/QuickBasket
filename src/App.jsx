
import React, { useState } from "react";

// Redux hooks
import { useSelector, useDispatch } from "react-redux";

// Toast notifications
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Redux cart actions
import {
  addToCart,
  decreaseQuantity,
  removeFromCart
} from "./redux/cartSlice";

// Import all components
import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import Drinks from "./Drinks.jsx";
import Cart from "./Cart.jsx";
import Register from "./Register.jsx";
import Login from "./Login.jsx";

// Import CSS
import "./App.css";

function App() {

  // Store the currently selected page
  const [page, setPage] = useState("home");

  // Get logged-in user from localStorage
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser")) || null;
    } catch {
      return null;
    }
  });

  // Get cart data from Redux
  const cart = useSelector((state) => state.cart) || [];

  // Initialize Redux dispatch
  const dispatch = useDispatch();

  // Calculate total cart quantity
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total cart price
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Handle successful login
  const handleLogin = (loggedUser) => {
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(loggedUser)
    );

    setUser(loggedUser);
    setPage("home");

    toast.success("Welcome to QuickBasket!");
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");

    setUser(null);
    setPage("home");

    toast.info("Logged out successfully!");
  };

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

  // Navigation menu items
  const navigation = [
    ["home", "Home"],
    ["veg", "Vegetables"],
    ["nonveg", "Non-Veg"],
    ["drinks", "Drinks"]
  ];

  // Display the application
  return (
    <div className="app-shell">

      {/* Toast notification container */}
      <ToastContainer
        position="top-right"
        autoClose={1800}
      />

      {/* ================= PUBLIC NAVBAR ================= */}

      {!user && (
        <header className="site-header">

          {/* Company logo */}
          <button
            className="brand"
            onClick={() => setPage("home")}
          >
            <span className="brand-mark">Q</span>

            <span>
              quick<span>basket</span>
              <small>FRESHNESS, MADE EASY</small>
            </span>
          </button>

          {/* Public navigation */}
          <nav className="main-nav">
            <button
              className="nav-link"
              onClick={() => setPage("home")}
            >
              Home
            </button>
          </nav>

          {/* Login and Register buttons */}
          <div className="auth-nav">
            <button
              className="nav-link"
              onClick={() => setPage("login")}
            >
              Login
            </button>

            <button
              className="auth-register-btn"
              onClick={() => setPage("register")}
            >
              Register
            </button>
          </div>

        </header>
      )}

      {/* ================= LOGGED-IN NAVBAR ================= */}

      {user && (
        <header className="site-header">

          {/* Company logo */}
          <button
            className="brand"
            onClick={() => setPage("home")}
          >
            <span className="brand-mark">Q</span>

            <span>
              quick<span>basket</span>
              <small>FRESHNESS, MADE EASY</small>
            </span>
          </button>

          {/* Shopping navigation */}
          <nav className="main-nav">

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

          {/* Display user information */}
          <div className="user-info">
            <span>
              👋 Welcome, {user.name || user.email}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          {/* Cart button */}
          <button
            className="header-cart"
            onClick={() => setPage("cart")}
          >
            <span className="cart-icon">🛒</span>
            <span>My Cart</span>
            <b>{totalItems}</b>
          </button>

        </header>
      )}

      {/* ================= PAGE CONTENT ================= */}

      <main className="page-content">

        {/* Public Home page */}
        {!user && page === "home" && (
          <div className="welcome-page">

            <div className="welcome-content">

              <span className="welcome-tag">
                🥬 FRESHNESS AT YOUR DOORSTEP
              </span>

              <h1>
                Welcome to <span>QuickBasket</span>
              </h1>

              <h2>Fresh Food. Fresh Life.</h2>

              <p>
                Shop fresh vegetables, quality meat and
                refreshing drinks from the comfort of
                your home.
              </p>

              <div className="welcome-buttons">

                <button
                  className="welcome-login"
                  onClick={() => setPage("login")}
                >
                  Login Now →
                </button>

                <button
                  className="welcome-register"
                  onClick={() => setPage("register")}
                >
                  Create Account
                </button>

              </div>

              <div className="welcome-features">
                <div>🥦 Fresh Vegetables</div>
                <div>🍗 Quality Non-Veg</div>
                <div>🥤 Fresh Drinks</div>
                <div>🚚 Easy Shopping</div>
              </div>

            </div>
          </div>
        )}

        {/* Registration page */}
        {!user && page === "register" && (
          <Register
            onRegisterSuccess={() => setPage("login")}
          />
        )}

        {/* Login page */}
        {!user && page === "login" && (
          <Login
            onLogin={handleLogin}
            onGoToRegister={() => setPage("register")}
          />
        )}

        {/* Logged-in Home page */}
        {user && page === "home" && (
          <Home setPage={setPage} />
        )}

        {/* Vegetables page */}
        {user && page === "veg" && (
          <Veg
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            setPage={setPage}
          />
        )}

        {/* Non-Veg page */}
        {user && page === "nonveg" && (
          <NonVeg
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            setPage={setPage}
          />
        )}

        {/* Drinks page */}
        {user && page === "drinks" && (
          <Drinks
            cart={cart}
            addToCart={handleAddToCart}
            decreaseQuantity={handleDecrease}
            setPage={setPage}
          />
        )}

        {/* Cart page */}
        {user && page === "cart" && (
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

// Export App component
export default App;

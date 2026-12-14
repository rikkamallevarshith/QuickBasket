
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
import Cart from "./Cart.jsx";

import "./App.css";

function App() {
  const [page, setPage] = React.useState("home");

  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(product.name + " added to cart!");
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.info("Product removed from cart");
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={2000} />

      <nav className="navbar">
        <h2>🛒 QuickBasket</h2>

        <div>
          <button onClick={() => setPage("home")}>Home</button>

          <button onClick={() => setPage("veg")}>Veg</button>

          <button onClick={() => setPage("nonveg")}>Non-Veg</button>

          <button onClick={() => setPage("cart")}>
            Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
          </button>
        </div>
      </nav>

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
        />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          addToCart={handleAddToCart}
          decreaseQuantity={handleDecrease}
          removeFromCart={handleRemove}
          setPage={setPage}
        />
      )}
    </div>
  );
}

export default App;

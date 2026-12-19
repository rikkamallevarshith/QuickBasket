
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer
  }
});

// Automatically save cart whenever Redux state changes
store.subscribe(() => {
  try {
    localStorage.setItem(
      "quickbasket-cart",
      JSON.stringify(store.getState().cart)
    );
  } catch (error) {
    console.error("Unable to save cart:", error);
  }
});

export default store;

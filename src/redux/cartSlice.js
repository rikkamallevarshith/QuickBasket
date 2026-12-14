
import { createSlice } from "@reduxjs/toolkit";

// Load cart from LocalStorage
const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("quickbasket-cart");

    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Unable to load cart:", error);
    return [];
  }
};

const cartSlice = createSlice({
  name: "cart",

  initialState: loadCart(),

  reducers: {

    // Add product
    addToCart: (state, action) => {
      const existingItem = state.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    // Remove product
    removeFromCart: (state, action) => {
      return state.filter(
        item => item.id !== action.payload
      );
    },

    // Increase quantity
    increaseQuantity: (state, action) => {
      const item = state.find(
        item => item.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease quantity
    decreaseQuantity: (state, action) => {
      const item = state.find(
        item => item.id === action.payload
      );

      if (item) {
        item.quantity -= 1;
      }

      return state.filter(item => item.quantity > 0);
    }

  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} = cartSlice.actions;

export default cartSlice.reducer;

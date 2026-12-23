import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

// Import the main application component
import App from "./App.jsx";

// Import the Redux store
import store from "./redux/store.js";

// Import global CSS styles
import "./index.css";

// Create the React root and render the application
ReactDOM.createRoot(
  document.getElementById("root")
).render(

  // Enable React Strict Mode for development checks
  <React.StrictMode>

    {/* Make the Redux store available to all components */}
    <Provider store={store}>

      {/* Display the main QuickBasket application */}
      <App />

    </Provider>

  </React.StrictMode>
);
import React from "react";
import "./Veg.css";

// List of all available vegetable products
const vegProducts = [
  { id: 1, name: "Fresh Tomatoes", price: 40, weight: "1 kg", image: "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 3, name: "Fresh Carrots", price: 50, weight: "1 kg", image: "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 4, name: "Fresh Broccoli", price: 80, weight: "500 g", image: "https://images.pexels.com/photos/399629/pexels-photo-399629.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 5, name: "Fresh Bell Peppers", price: 60, weight: "500 g", image: "https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 6, name: "Fresh Cauliflower", price: 45, weight: "1 piece", image: "https://images.pexels.com/photos/6316515/pexels-photo-6316515.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 7, name: "Fresh Cucumbers", price: 30, weight: "1 kg", image: "https://images.pexels.com/photos/2329440/pexels-photo-2329440.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 8, name: "Fresh Onions", price: 40, weight: "1 kg", image: "https://images.pexels.com/photos/4197447/pexels-photo-4197447.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { id: 9, name: "Fresh Spinach", price: 25, weight: "1 bunch", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=800" },
  { id: 10, name: "Fresh Brinjal", price: 40, weight: "1 kg", image: "https://images.pexels.com/photos/321551/pexels-photo-321551.jpeg?auto=compress&cs=tinysrgb&w=800" }
];

// Veg component receives cart data and functions from App.jsx
function Veg({ cart = [], addToCart, decreaseQuantity }) {

  return (
    <div className="veg-page">

      {/* Vegetables page banner */}
      <div className="veg-banner">

        <span className="veg-tag">
          FRESH & NATURAL
        </span>

        <h1>Fresh Vegetables</h1>

        <p>
          Farm fresh vegetables delivered to your doorstep.
        </p>

      </div>

      {/* Vegetable section heading and product count */}
      <div className="veg-heading">

        <div>
          <h2>Explore Vegetables</h2>
          <p>Fresh picks for your everyday meals</p>
        </div>

        <span>{vegProducts.length} Products</span>

      </div>

      {/* Display all vegetable products in a grid */}
      <div className="veg-grid">

        {vegProducts.map((product) => {

          // Find the current product in the shopping cart
          const cartItem = cart.find(
            (item) => item.id === product.id
          );

          // Get the current quantity of the product
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="veg-card" key={product.id}>

              {/* Product image section */}
              <div className="veg-image-box">

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"

                  // Handle unavailable product images
                  onError={(e) => {
                    e.currentTarget.style.display = "none";

                    // Add fallback CSS class when image fails to load
                    e.currentTarget.parentElement.classList.add(
                      "image-error"
                    );
                  }}
                />

                {/* Fresh product label */}
                <span className="veg-fresh-label">
                  FRESH
                </span>

              </div>

              {/* Product information section */}
              <div className="veg-details">

                <h3>{product.name}</h3>

                {/* Display product weight */}
                <p className="veg-weight">
                  {product.weight}
                </p>

                <div className="veg-bottom">

                  {/* Display product price */}
                  <strong>₹{product.price}</strong>

                  {/* Show ADD button when product is not in cart */}
                  {quantity === 0 ? (

                    <button
                      className="veg-add-btn"
                      onClick={() => addToCart(product)}
                    >
                      + ADD
                    </button>

                  ) : (

                    // Show quantity controls when product is in cart
                    <div className="quantity-control">

                      {/* Decrease product quantity */}
                      <button
                        onClick={() => decreaseQuantity(product.id)}
                      >
                        −
                      </button>

                      {/* Display current product quantity */}
                      <span>{quantity}</span>

                      {/* Increase product quantity */}
                      <button
                        onClick={() => addToCart(product)}
                      >
                        +
                      </button>

                    </div>

                  )}

                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

// Export Veg component for use in App.jsx
export default Veg;
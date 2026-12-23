import React from "react";
import "./NonVeg.css";

// List of all available non-vegetarian products
const nonVegProducts = [
  { id: 101, name: "Fresh Chicken", price: 220, weight: "1 kg", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800" },
  { id: 102, name: "Fresh Fish", price: 300, weight: "1 kg", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800" },
  { id: 103, name: "Fresh Eggs", price: 80, weight: "12 pieces", image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=800" },
  { id: 104, name: "Fresh Prawns", price: 400, weight: "500 g", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800" },
  { id: 105, name: "Chicken Breast", price: 280, weight: "500 g", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800" },
  { id: 106, name: "Fresh Crab", price: 450, weight: "1 kg", image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=800" }
];

// NonVeg component receives cart information and functions from App.jsx
function NonVeg({ cart = [], addToCart, decreaseQuantity }) {

  return (
    <div className="nonveg-page">

      {/* Non-vegetarian products banner */}
      <div className="nonveg-banner">

        <span className="nonveg-tag">
          FRESH QUALITY MEAT & SEAFOOD
        </span>

        <h1>Fresh Non-Veg</h1>

        <p>
          Premium quality chicken, seafood and eggs delivered fresh to your doorstep.
        </p>

      </div>

      {/* Section heading and total product count */}
      <div className="nonveg-heading">

        <div>
          <h2>Explore Non-Veg</h2>
          <p>Fresh quality products for your kitchen</p>
        </div>

        <span>{nonVegProducts.length} Products</span>

      </div>

      {/* Display all non-vegetarian products */}
      <div className="nonveg-grid">

        {nonVegProducts.map((product) => {

          // Find the current product in the shopping cart
          const cartItem = cart.find(
            (item) => item.id === product.id
          );

          // Get the current product quantity
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="nonveg-card" key={product.id}>

              {/* Product image section */}
              <div className="nonveg-image-box">

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"

                  // Handle unavailable product images
                  onError={(e) => {
                    e.currentTarget.style.display = "none";

                    // Add a fallback CSS class when image loading fails
                    e.currentTarget.parentElement.classList.add(
                      "nonveg-image-error"
                    );
                  }}
                />

                {/* Fresh product label */}
                <span className="nonveg-fresh-label">
                  FRESH
                </span>

              </div>

              {/* Product information section */}
              <div className="nonveg-details">

                <h3>{product.name}</h3>

                {/* Display product weight */}
                <p className="nonveg-weight">
                  {product.weight}
                </p>

                <div className="nonveg-bottom">

                  {/* Display product price */}
                  <strong>₹{product.price}</strong>

                  {/* Show ADD button if product is not in cart */}
                  {quantity === 0 ? (

                    <button
                      className="nonveg-add-btn"
                      onClick={() => addToCart(product)}
                    >
                      + ADD
                    </button>

                  ) : (

                    // Show quantity controls if product is already in cart
                    <div className="quantity-control">

                      {/* Decrease product quantity */}
                      <button
                        onClick={() => decreaseQuantity(product.id)}
                      >
                        −
                      </button>

                      {/* Display current quantity */}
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

// Export NonVeg component for use in App.jsx
export default NonVeg;
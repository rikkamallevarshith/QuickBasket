import React from "react";
import "./Drinks.css";

// List of all available drinks
const drinkProducts = [
  { id: 201, name: "Fresh Orange Juice", price: 120, weight: "1 litre", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800" },
  { id: 202, name: "Fresh Mango Juice", price: 100, weight: "1 litre", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800" },
  { id: 203, name: "Cold Coffee", price: 90, weight: "500 ml", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800" },
  { id: 204, name: "Strawberry Milkshake", price: 110, weight: "500 ml", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800" },
  { id: 206, name: "Watermelon Juice", price: 80, weight: "500 ml", image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800" },
  { id: 207, name: "Coconut Water", price: 50, weight: "500 ml", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800" },
  { id: 208, name: "Freshh Pomegranate Juice", price: 130, weight: "500 ml", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800" }
];

// Drinks component receives cart data and cart functions from App.jsx
function Drinks({ cart = [], addToCart, decreaseQuantity }) {

  return (
    <div className="drinks-page">

      {/* Drinks page banner */}
      <div className="drinks-banner">

        <span className="drinks-tag">
          FRESH • COOL • REFRESHING
        </span>

        <h1>Fresh Drinks</h1>

        <p>
          Delicious juices and refreshing drinks delivered to your doorstep.
        </p>

      </div>

      {/* Drinks section heading and product count */}
      <div className="drinks-heading">

        <div>
          <h2>Explore Drinks</h2>
          <p>Refresh yourself with every sip</p>
        </div>

        <span>{drinkProducts.length} Products</span>

      </div>

      {/* Display all drink products in a grid */}
      <div className="drinks-grid">

        {drinkProducts.map((product) => {

          // Find the current product inside the cart
          const cartItem = cart.find(
            (item) => item.id === product.id
          );

          // Get the product quantity from the cart
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="drinks-card" key={product.id}>

              {/* Product image section */}
              <div className="drinks-image-box">

                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"

                  // Handle image loading errors
                  onError={(e) => {
                    e.currentTarget.style.display = "none";

                    // Add an error class if the image is unavailable
                    e.currentTarget.parentElement.classList.add(
                      "drinks-image-error"
                    );
                  }}
                />

                {/* Fresh product label */}
                <span className="drinks-fresh-label">
                  FRESH
                </span>

              </div>

              {/* Product details section */}
              <div className="drinks-details">

                <h3>{product.name}</h3>

                {/* Display product weight */}
                <p className="drinks-weight">
                  {product.weight}
                </p>

                <div className="drinks-bottom">

                  {/* Display product price */}
                  <strong>₹{product.price}</strong>

                  {/* Show ADD button when product is not in cart */}
                  {quantity === 0 ? (

                    <button
                      className="drinks-add-btn"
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

// Export Drinks component for use in App.jsx
export default Drinks;
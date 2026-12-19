
import React from "react";
import "./Drinks.css";

const drinkProducts = [
  { id: 201, name: "Fresh Orange Juice", price: 120, weight: "1 litre", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800" },
  { id: 202, name: "Fresh Mango Juice", price: 100, weight: "1 litre", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=800" },
  { id: 203, name: "Cold Coffee", price: 90, weight: "500 ml", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800" },
  { id: 204, name: "Strawberry Milkshake", price: 110, weight: "500 ml", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800" },
  { id: 206, name: "Watermelon Juice", price: 80, weight: "500 ml", image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800" },
  { id: 207, name: "Coconut Water", price: 50, weight: "500 ml", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800" },
  { id: 208, name: "Pomegranate Juice", price: 130, weight: "500 ml", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800" }
];

function Drinks({ cart = [], addToCart, decreaseQuantity }) {
  return (
    <div className="drinks-page">

      <div className="drinks-banner">
        <span className="drinks-tag">FRESH • COOL • REFRESHING</span>
        <h1>Fresh Drinks</h1>
        <p>Delicious juices and refreshing drinks delivered to your doorstep.</p>
      </div>

      <div className="drinks-heading">
        <div>
          <h2>Explore Drinks</h2>
          <p>Refresh yourself with every sip</p>
        </div>
        <span>{drinkProducts.length} Products</span>
      </div>

      <div className="drinks-grid">
        {drinkProducts.map((product) => {
          const cartItem = cart.find(item => item.id === product.id);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="drinks-card" key={product.id}>

              <div className="drinks-image-box">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("drinks-image-error");
                  }}
                />
                <span className="drinks-fresh-label">FRESH</span>
              </div>

              <div className="drinks-details">
                <h3>{product.name}</h3>
                <p className="drinks-weight">{product.weight}</p>

                <div className="drinks-bottom">
                  <strong>₹{product.price}</strong>

                  {quantity === 0 ? (
                    <button
                      className="drinks-add-btn"
                      onClick={() => addToCart(product)}
                    >
                      + ADD
                    </button>
                  ) : (
                    <div className="quantity-control">
                      <button onClick={() => decreaseQuantity(product.id)}>−</button>
                      <span>{quantity}</span>
                      <button onClick={() => addToCart(product)}>+</button>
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

export default Drinks;

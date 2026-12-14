
import React from "react";

const nonVegProducts = [
  {
    id: 101,
    name: "Fresh Chicken",
    price: 250,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
  },
  {
    id: 102,
    name: "Fresh Fish",
    price: 300,
    image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
  },
  {
    id: 103,
    name: "Fresh Eggs",
    price: 80,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
  },
  {
    id: 104,
    name: "Fresh Prawns",
    price: 400,
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
  },
  {
    id: 105,
    name: "Chicken Breast",
    price: 280,
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500"
  },
  {
    id: 106,
    name: "Fresh Crab",
    price: 450,
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500"
  }
];

function NonVeg({ cart = [], addToCart, decreaseQuantity }) {
  return (
    <div style={{ padding: "25px" }}>
      <h1 style={{ textAlign: "center", color: "#d62828" }}>
        🍗 Fresh Non-Veg Products
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "25px"
      }}>
        {nonVegProducts.map((product) => {
          const cartItem = cart.find(item => item.id === product.id);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div
              key={product.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "15px",
                textAlign: "center",
                boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "170px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />

              <h3>{product.name}</h3>

              <h3 style={{ color: "green" }}>
                ₹{product.price}
              </h3>

              {quantity === 0 ? (
                <button
                  onClick={() => addToCart(product)}
                  style={{
                    backgroundColor: "#e63946",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  Add to Cart
                </button>
              ) : (
                <div>
                  <button onClick={() => decreaseQuantity(product.id)}>
                    -
                  </button>

                  <span style={{ margin: "0 15px" }}>
                    {quantity}
                  </span>

                  <button onClick={() => addToCart(product)}>
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NonVeg;


import React from "react";

const vegProducts = [
  {
    id: 1,
    name: "Tomato",
    price: 30,
    weight: "1 kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400"
  },
  {
    id: 2,
    name: "Potato",
    price: 40,
    weight: "1 kg",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400"
  },
  {
    id: 3,
    name: "Carrot",
    price: 50,
    weight: "1 kg",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400"
  },
  {
    id: 4,
    name: "Broccoli",
    price: 60,
    weight: "500 g",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400"
  },
  {
    id: 5,
    name: "Onion",
    price: 35,
    weight: "1 kg",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400"
  },
  {
    id: 6,
    name: "Capsicum",
    price: 45,
    weight: "500 g",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400"
  }
];

function Veg({ cart, addToCart, decreaseQuantity, setPage }) {
  return (
    <div className="product-page">

      <h1>Fresh Vegetables 🥦</h1>
      <p>Choose your favourite fresh vegetables.</p>

      <div className="product-container">

        {vegProducts.map(product => {
          const cartItem = cart.find(
            item => item.id === product.id
          );

          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div className="product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <h3>{product.name}</h3>

              <p>{product.weight}</p>

              <h4>₹{product.price}</h4>

              {quantity === 0 ? (

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>

              ) : (

                <div className="quantity-control">

                  <button onClick={() => decreaseQuantity(product)}>
                    -
                  </button>

                  <span>{quantity}</span>

                  <button onClick={() => addToCart(product)}>
                    +
                  </button>

                </div>

              )}

            </div>
          );
        })}

      </div>

      <button
        className="view-cart-button"
        onClick={() => setPage("cart")}
      >
        View Cart 🛒
      </button>

    </div>
  );
}

export default Veg;

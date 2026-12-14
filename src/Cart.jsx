
import React from "react";
import "./Cart.css";

function Cart({ cart, decreaseQuantity, addToCart, removeFromCart, setPage }) {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>My Shopping Cart 🛒</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add your favourite products to continue shopping.</p>

          <button onClick={() => setPage("veg")}>
            Start Shopping
          </button>
        </div>

      ) : (

        <>

          <div className="cart-items">

            {cart.map(item => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-product-details">

                  <h3>{item.name}</h3>

                  <p>{item.weight}</p>

                  <h4>₹{item.price}</h4>

                  <div className="quantity-control">

                    <button onClick={() => decreaseQuantity(item)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => addToCart(item)}>
                      +
                    </button>

                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

                <h3>
                  ₹{item.price * item.quantity}
                </h3>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>Total Products: {totalItems}</p>

            <h2>Total Amount: ₹{totalPrice}</h2>

            <button onClick={() => setPage("veg")}>
              Continue Shopping
            </button>

            <button
              className="checkout-button"
              onClick={() => alert("Thank you for shopping with QuickBasket!")}
            >
              Place Order
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;

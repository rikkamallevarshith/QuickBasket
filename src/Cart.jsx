
import React from "react";
import "./Cart.css";
import QRCode from "react-qr-code";

function Cart({
  cart,
  decreaseQuantity,
  addToCart,
  removeFromCart,
  setPage,
  totalAmount
}) {
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const upiId = "8639864491-2@ybl";
  const payeeName = "QuickBasket";

  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${Number(totalAmount).toFixed(2)}&cu=INR`;

  const handleDecrease = (item) => {
    if (item.quantity <= 1) {
      removeFromCart(item.id);
    } else {
      decreaseQuantity(item.id);
    }
  };

  const handlePlaceOrder = () => {
    if (totalAmount <= 0) {
      alert("Your cart is empty!");
      return;
    }

    alert(
      "Please complete your UPI payment. Order confirmation requires payment verification."
    );
  };

  return (
    <div className="cart-page">

      <h1>My Shopping Cart 🛒</h1>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <div style={{ fontSize: "65px", marginBottom: "15px" }}>
            🛍️
          </div>

          <h2>Your cart is empty!</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <button onClick={() => setPage("veg")}>
            Start Shopping →
          </button>
        </div>

      ) : (

        <>

          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-product-details">

                  <h3>{item.name}</h3>

                  <p>{item.weight}</p>

                  <h4>₹{Number(item.price).toFixed(2)}</h4>

                  <div className="quantity-control">

                    <button
                      onClick={() => handleDecrease(item)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => addToCart(item)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑 Remove
                  </button>

                </div>

                <h3 className="item-total">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </h3>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>🧾 Order Summary</h2>

            <p>Total Items: {totalItems}</p>

            <h2>
              Total Amount: ₹{Number(totalAmount).toFixed(2)}
            </h2>

            {totalAmount > 0 && (

              <div className="payment-section">

                <h2>💳 Secure UPI Payment</h2>

                <h3>
                  Scan QR to Pay ₹{Number(totalAmount).toFixed(2)}
                </h3>

                <div className="qr-container">

                  <QRCode
                    value={upiLink}
                    size={200}
                    level="H"
                  />

                </div>

                <p>UPI ID: {upiId}</p>

                <p className="payment-note">
                  Scan using Google Pay, PhonePe, Paytm
                  or any other UPI app.
                </p>

                <p className="payment-note">
                  Payment must be verified before an order
                  can be confirmed.
                </p>

              </div>

            )}

            <button onClick={() => setPage("veg")}>
              ← Continue Shopping
            </button>

            <button
              className="checkout-button"
              onClick={handlePlaceOrder}
            >
              Place Order →
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;

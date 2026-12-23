import React from "react";
import "./Cart.css";
import QRCode from "react-qr-code";

// Cart component receives cart data and functions from App.jsx
function Cart({
  cart,
  decreaseQuantity,
  addToCart,
  removeFromCart,
  setPage,
  totalAmount
}) {

  // Calculate the total number of products in the cart
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // UPI payment details
  const upiId = "8639864491-2@ybl";
  const payeeName = "QuickBasket";

  // Generate the UPI payment link with the current cart amount
  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${Number(totalAmount).toFixed(2)}&cu=INR`;

  // Decrease product quantity or remove it when quantity reaches 1
  const handleDecrease = (item) => {
    if (item.quantity <= 1) {
      removeFromCart(item.id);
    } else {
      decreaseQuantity(item.id);
    }
  };

  // Handle the Place Order button
  const handlePlaceOrder = () => {
    if (totalAmount <= 0) {
      alert("Your cart is empty!");
      return;
    }

    // Payment must be verified before confirming an order
    alert(
      "Please complete your UPI payment. Order confirmation requires payment verification."
    );
  };

  return (
    <div className="cart-page">

      {/* Cart page heading */}
      <h1>My Shopping Cart 🛒</h1>

      {/* Display a message when the cart is empty */}
      {cart.length === 0 ? (

        <div className="empty-cart">

          <div style={{ fontSize: "65px", marginBottom: "15px" }}>
            🛍️
          </div>

          <h2>Your cart is empty!</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          {/* Navigate to the vegetables page */}
          <button onClick={() => setPage("veg")}>
            Start Shopping →
          </button>

        </div>

      ) : (

        <>

          {/* Display all products added to the cart */}
          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                {/* Display product image */}
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-product-details">

                  {/* Display product information */}
                  <h3>{item.name}</h3>
                  <p>{item.weight}</p>
                  <h4>₹{Number(item.price).toFixed(2)}</h4>

                  {/* Product quantity controls */}
                  <div className="quantity-control">

                    {/* Decrease quantity */}
                    <button
                      onClick={() => handleDecrease(item)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    {/* Show current quantity */}
                    <span>{item.quantity}</span>

                    {/* Increase quantity */}
                    <button
                      onClick={() => addToCart(item)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>

                  </div>

                  {/* Remove product completely from cart */}
                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑 Remove
                  </button>

                </div>

                {/* Calculate individual product total */}
                <h3 className="item-total">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </h3>

              </div>

            ))}

          </div>

          {/* Display cart total and payment information */}
          <div className="cart-summary">

            <h2>🧾 Order Summary</h2>

            {/* Display total product quantity */}
            <p>Total Items: {totalItems}</p>

            {/* Display final cart amount */}
            <h2>
              Total Amount: ₹{Number(totalAmount).toFixed(2)}
            </h2>

            {/* Display QR payment section when cart has products */}
            {totalAmount > 0 && (

              <div className="payment-section">

                <h2>💳 Secure UPI Payment</h2>

                {/* Display the amount to be paid */}
                <h3>
                  Scan QR to Pay ₹{Number(totalAmount).toFixed(2)}
                </h3>

                {/* Generate QR code using the UPI payment link */}
                <div className="qr-container">

                  <QRCode
                    value={upiLink}
                    size={200}
                    level="H"
                  />

                </div>

                {/* Display UPI ID */}
                <p>UPI ID: {upiId}</p>

                {/* Display supported payment applications */}
                <p className="payment-note">
                  Scan using Google Pay, PhonePe, Paytm
                  or any other UPI app.
                </p>

                {/* Explain payment verification */}
                <p className="payment-note">
                  Payment must be verified before an order
                  can be confirmed.
                </p>

              </div>

            )}

            {/* Navigate back to shopping */}
            <button onClick={() => setPage("veg")}>
              ← Continue Shopping
            </button>

            {/* Place order button */}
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

// Export Cart component for use in App.jsx
export default Cart;
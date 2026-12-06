
import { useState } from "react";
import "./Checkout.css";

function Checkout({ cart, onBack, onPlaceOrder }) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal >= 500 ? 0 : 40;
  const grandTotal = subtotal + deliveryFee;

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const newOrderId = "GB" + Date.now().toString().slice(-8);

    const order = {
      orderId: newOrderId,
      customer,
      items: cart,
      subtotal,
      deliveryFee,
      total: grandTotal,
      paymentMethod,
      paymentStatus:
        paymentMethod === "UPI" ? "Demo payment successful" : "Pay on delivery",
      orderDate: new Date().toLocaleString(),
      status: "Order Placed",
    };

    onPlaceOrder(order);
    setOrderId(newOrderId);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for shopping with GreenBasket.</p>

          <div className="order-id">
            <span>Your Order ID</span>
            <strong>{orderId}</strong>
          </div>

          <p>
            Payment:{" "}
            {paymentMethod === "UPI"
              ? "UPI Demo Payment"
              : "Cash on Delivery"}
          </p>

          <h2>Total: ₹{grandTotal.toFixed(2)}</h2>

          <button
            className="checkout-primary"
            onClick={onBack}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <button className="back-button" onClick={onBack}>
          ← Back to Store
        </button>

        <div className="checkout-heading">
          <span>GREENBASKET</span>
          <h1>Checkout</h1>
          <p>Complete your details to place your order.</p>
        </div>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <section className="checkout-card">
              <h2>Delivery Details</h2>

              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={customer.name}
                onChange={handleChange}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={customer.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />

              <label>Delivery Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete delivery address"
                value={customer.address}
                onChange={handleChange}
                rows="4"
                required
              />
            </section>

            <section className="checkout-card">
              <h2>Payment Method</h2>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>💵 Cash on Delivery</span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={paymentMethod === "UPI"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>📱 UPI Payment (Demo)</span>
              </label>

              {paymentMethod === "UPI" && (
                <div className="upi-notice">
                  This is a demo payment. No real money will be transferred.
                  Payment will be simulated when you place the order.
                </div>
              )}
            </section>

            <button type="submit" className="checkout-primary">
              Place Order · ₹{grandTotal.toFixed(2)}
            </button>
          </form>

          <aside className="checkout-card order-summary">
            <h2>Order Summary</h2>

            {cart.map((item) => (
              <div className="summary-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>Qty: {item.quantity}</p>
                </div>
                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}

            <div className="summary-line">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-line">
              <span>Delivery Fee</span>
              <span>
                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
              </span>
            </div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>

            <p className="delivery-note">
              {deliveryFee === 0
                ? "You have unlocked free delivery!"
                : "Free delivery on orders above ₹500."}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Checkout;


import "./TrackOrder.css";

const orderStages = [
  "Pending",
  "Confirmed",
  "Packed",
  "Out for Delivery",
  "Delivered",
];

function TrackOrder({ order, onBack }) {
  if (!order) {
    return (
      <div className="tracking-page">
        <h2>Order not found</h2>
        <button onClick={onBack}>← Back to My Orders</button>
      </div>
    );
  }

  const currentStatus = order.status || "Pending";
  const currentStep = orderStages.indexOf(currentStatus);
  const isCancelled = currentStatus.toLowerCase() === "cancelled";

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "Date unavailable"
      : parsedDate.toLocaleString();
  };

  return (
    <div className="tracking-page">
      <header className="tracking-header">
        <div>
          <h1>🌿 GreenBasket</h1>
          <p>Order delivery tracking</p>
        </div>

        <button className="tracking-back-button" onClick={onBack}>
          ← Back to My Orders
        </button>
      </header>

      <main className="tracking-container">
        <div className="tracking-title">
          <span>YOUR DELIVERY</span>
          <h2>Track Your Order</h2>
          <p>Stay updated on your grocery delivery.</p>
        </div>

        <section className="tracking-order-card">
          <div className="tracking-order-info">
            <div>
              <span>ORDER ID</span>
              <h3>{order.id}</h3>
            </div>

            <div className="tracking-current-status">
              <span>Current Status</span>
              <strong className={isCancelled ? "cancelled" : ""}>
                {currentStatus}
              </strong>
            </div>
          </div>

          <div className="tracking-date">
            <span>Order placed on</span>
            <strong>{formatDate(order.orderDate)}</strong>
          </div>

          {isCancelled ? (
            <div className="tracking-cancelled">
              <span>⚠️</span>
              <div>
                <h3>Order Cancelled</h3>
                <p>This order is no longer being processed.</p>
              </div>
            </div>
          ) : (
            <div className="tracking-timeline">
              {orderStages.map((stage, index) => {
                const completed = currentStep >= index;
                const active = currentStep === index;

                return (
                  <div
                    className={`tracking-stage ${
                      completed ? "completed" : ""
                    } ${active ? "active" : ""}`}
                    key={stage}
                  >
                    <div className="tracking-stage-marker">
                      {completed ? "✓" : index + 1}
                    </div>

                    <div className="tracking-stage-content">
                      <h4>{stage}</h4>
                      <p>
                        {active
                          ? "Your order is currently at this stage."
                          : completed
                          ? "Completed"
                          : "Waiting for this step"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="tracking-summary">
          <h3>Order Summary</h3>

          {(order.items || []).map((item, index) => (
            <div className="tracking-item" key={`${item.id}-${index}`}>
              <div>
                <strong>{item.name}</strong>
                <span>
                  {item.quantity} × ₹{Number(item.price).toFixed(2)}
                </span>
              </div>

              <strong>
                ₹{(
                  Number(item.quantity) * Number(item.price)
                ).toFixed(2)}
              </strong>
            </div>
          ))}

          <div className="tracking-total">
            <span>Total Paid / Payable</span>
            <strong>₹{Number(order.total || 0).toFixed(2)}</strong>
          </div>
        </section>
      </main>
    </div>
  );
}

export default TrackOrder;

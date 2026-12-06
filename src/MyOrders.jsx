
import "./MyOrders.css";

function MyOrders({ orders, onBack, onTrackOrder, onCancelOrder }) {
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString();
  };

  const getStatusClass = (status) => {
    return String(status || "Pending")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  const canCancelOrder = (status) => {
    return ["Pending", "Confirmed"].includes(status || "Pending");
  };

  const handleCancelOrder = (order) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${order.id}?`
    );

    if (confirmed && onCancelOrder) {
      onCancelOrder(order.id);
    }
  };

  return (
    <div className="my-orders-page">
      <header className="my-orders-header">
        <div>
          <h1>🌿 GreenBasket</h1>
          <p>Your shopping journey</p>
        </div>

        <button onClick={onBack} className="orders-back-button">
          ← Back to Store
        </button>
      </header>

      <main className="my-orders-container">
        <div className="my-orders-heading">
          <span className="orders-eyebrow">YOUR ACCOUNT</span>
          <h2>My Orders</h2>
          <p>View your purchases and track their delivery status.</p>
        </div>

        <div className="my-orders-count">
          <strong>{orders.length}</strong>
          <span>
            {orders.length === 1 ? "Order placed" : "Orders placed"}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="my-orders-empty">
            <span>🛍️</span>
            <h3>No orders yet</h3>
            <p>Your grocery orders will appear here after checkout.</p>
            <button onClick={onBack}>Start Shopping →</button>
          </div>
        ) : (
          <div className="my-orders-list">
            {orders.map((order) => {
              const status = order.status || "Pending";

              return (
                <article className="customer-order-card" key={order.id}>
                  <div className="customer-order-top">
                    <div>
                      <span className="orders-eyebrow">ORDER ID</span>
                      <h3>{order.id || "Order"}</h3>
                      <p>{formatDate(order.orderDate)}</p>
                    </div>

                    <span
                      className={`customer-order-status ${getStatusClass(
                        status
                      )}`}
                    >
                      {status}
                    </span>
                  </div>

                  <div className="customer-order-items">
                    <h4>Items ordered</h4>

                    {(order.items || []).map((item, index) => (
                      <div
                        className="customer-order-item"
                        key={`${order.id}-${item.id}-${index}`}
                      >
                        <div>
                          <strong>{item.name}</strong>
                          <span>
                            {item.quantity} × ₹
                            {Number(item.price).toFixed(2)}
                          </span>
                        </div>

                        <strong>
                          ₹
                          {(
                            Number(item.price) * Number(item.quantity)
                          ).toFixed(2)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="customer-order-details">
                    <div>
                      <span>Payment method</span>
                      <strong>{order.paymentMethod || "Not specified"}</strong>
                    </div>

                    <div>
                      <span>Payment status</span>
                      <strong>{order.paymentStatus || "Not specified"}</strong>
                    </div>

                    <div>
                      <span>Delivery address</span>
                      <strong>
                        {order.customer?.address || "Not provided"}
                      </strong>
                    </div>
                  </div>

                  <div className="customer-order-total">
                    <span>Order Total</span>
                    <strong>
                      ₹{Number(order.total || 0).toFixed(2)}
                    </strong>
                  </div>

                  <div className="customer-order-actions">
                    <button
                      className="track-order-button"
                      onClick={() => onTrackOrder(order)}
                    >
                      📦 Track Order →
                    </button>

                    {canCancelOrder(status) && (
                      <button
                        className="cancel-order-button"
                        onClick={() => handleCancelOrder(order)}
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default MyOrders;


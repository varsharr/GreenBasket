
import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({
  products,
  setProducts,
  orders = [],
  setOrders = () => {},
  onLogout,
}) {
  const emptyForm = {
    name: "",
    category: "Fruits",
    price: "",
    unit: "kg",
    stock: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");

  // Inventory calculations
  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const lowStockProducts = products.filter(
    (product) => Number(product.stock) <= 10
  );

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Order calculations
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((total, order) => {
    if (order.status === "Cancelled") return total;
    return total + Number(order.total || 0);
  }, 0);

  const pendingOrders = orders.filter(
    (order) => !order.status || order.status === "Pending"
  ).length;

  const filteredOrders = orders.filter((order) => {
    const customerName =
      order.customer?.name || order.customerName || "";

    const orderId = order.id || order.orderId || "";

    return (
      String(customerName)
        .toLowerCase()
        .includes(orderSearch.toLowerCase()) ||
      String(orderId)
        .toLowerCase()
        .includes(orderSearch.toLowerCase())
    );
  });

  // Product form handlers
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      unit: form.unit.trim(),
      stock: Number(form.stock),
    };

    if (
      !productData.name ||
      !productData.unit ||
      productData.price <= 0 ||
      productData.stock < 0
    ) {
      alert("Please enter valid product details.");
      return;
    }

    if (editingId !== null) {
      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      );

      setEditingId(null);
    } else {
      setProducts((previousProducts) => [
        ...previousProducts,
        {
          id: Date.now(),
          ...productData,
          rating: 4.5,
          tag: "NEW",
          image: "photo-1542838132-92c53300491e",
        },
      ]);
    }

    setForm(emptyForm);
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      unit: product.unit,
      stock: String(product.stock),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setProducts((previousProducts) =>
      previousProducts.filter((product) => product.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) => {
        const currentId = order.id || order.orderId;

        return String(currentId) === String(orderId)
          ? { ...order, status: newStatus }
          : order;
      })
    );
  };

  // Display helpers
  const formatDate = (dateValue) => {
    if (!dateValue) return "Date unavailable";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "Date unavailable";

    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getOrderItems = (order) => {
    if (!Array.isArray(order.items)) return [];

    return order.items;
  };

  const getOrderStatus = (order) => order.status || "Pending";

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span>🌿</span>
          <div>
            <h1>GreenBasket</h1>
            <p>Admin Control Panel</p>
          </div>
        </div>

        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        {/* Welcome */}
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">ADMINISTRATION</span>
            <h2>Admin Dashboard</h2>
            <p>Manage your store, inventory and customer orders.</p>
          </div>
          <span className="welcome-icon">📊</span>
        </section>

        {/* Store statistics */}
        <section className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">🛍️</div>
            <span>Total Products</span>
            <h2>{products.length}</h2>
            <small>Products listed in store</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <span>Total Stock</span>
            <h2>{totalStock}</h2>
            <small>Available units across products</small>
          </div>

          <div className="stat-card warning-stat">
            <div className="stat-icon">⚠️</div>
            <span>Low Stock Products</span>
            <h2>{lowStockProducts.length}</h2>
            <small>Products with 10 or fewer units</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🧾</div>
            <span>Total Orders</span>
            <h2>{totalOrders}</h2>
            <small>Customer orders received</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <span>Order Revenue</span>
            <h2>₹{totalRevenue.toFixed(2)}</h2>
            <small>Excluding cancelled orders</small>
          </div>

          <div className="stat-card warning-stat">
            <div className="stat-icon">⏳</div>
            <span>Pending Orders</span>
            <h2>{pendingOrders}</h2>
            <small>Orders awaiting confirmation</small>
          </div>
        </section>

        {/* Inventory form */}
        <section className="inventory-form-section">
          <div className="admin-section-heading">
            <div>
              <span className="dashboard-eyebrow">PRODUCT CONTROL</span>
              <h2>
                {editingId !== null ? "Edit Product" : "Add New Product"}
              </h2>
              <p>Enter the product details below.</p>
            </div>
            <span className="form-icon">✏️</span>
          </div>

          <form onSubmit={handleSubmit} className="inventory-form">
            <div className="form-field">
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                placeholder="Example: Fresh Apples"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Dairy">Dairy</option>
                <option value="Bakery">Bakery</option>
              </select>
            </div>

            <div className="form-field">
              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                placeholder="Enter price"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Unit</label>
              <input
                type="text"
                name="unit"
                placeholder="kg, pack, dozen"
                value={form.unit}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Available Stock</label>
              <input
                type="number"
                name="stock"
                placeholder="Enter stock quantity"
                min="0"
                step="1"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="save-product-button">
                {editingId !== null ? "Update Product" : "+ Add Product"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Inventory table */}
        <section className="inventory-table-section">
          <div className="inventory-title">
            <div>
              <span className="dashboard-eyebrow">INVENTORY LIST</span>
              <h2>Manage Products</h2>
              <p>Update product details and monitor stock levels.</p>
            </div>

            <div className="inventory-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="inventory-table-wrapper">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="product-name-cell">{product.name}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price}</td>
                    <td>
                      {product.stock} {product.unit}
                    </td>
                    <td>
                      <span
                        className={
                          Number(product.stock) <= 10
                            ? "stock-status low"
                            : "stock-status available"
                        }
                      >
                        {Number(product.stock) <= 10
                          ? "Low Stock"
                          : "Available"}
                      </span>
                    </td>
                    <td className="action-buttons">
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-inventory">
                      No matching products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Low stock alerts */}
        <section className="low-stock-section">
          <h2>⚠️ Low Stock Alerts</h2>
          <p>Products that need restocking.</p>

          {lowStockProducts.length === 0 ? (
            <div className="no-low-stock">
              All products have sufficient stock.
            </div>
          ) : (
            <div className="low-stock-list">
              {lowStockProducts.map((product) => (
                <div className="low-stock-item" key={product.id}>
                  <span>{product.name}</span>
                  <strong>
                    {product.stock} {product.unit} left
                  </strong>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Order management */}
        <section className="orders-management-section">
          <div className="orders-heading">
            <div>
              <span className="dashboard-eyebrow">CUSTOMER ACTIVITY</span>
              <h2>Order Management</h2>
              <p>View customer orders and update delivery progress.</p>
            </div>

            <div className="orders-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search customer or order ID..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
              />
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="orders-empty">
              <span>🧾</span>
              <h3>No orders yet</h3>
              <p>
                Customer orders will appear here after checkout is completed.
              </p>
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map((order, index) => {
                const orderId = order.id || order.orderId || `ORDER-${index + 1}`;
                const customer = order.customer || {};
                const items = getOrderItems(order);
                const status = getOrderStatus(order);

                return (
                  <article className="order-card" key={orderId}>
                    <div className="order-card-top">
                      <div>
                        <span className="order-id-label">ORDER ID</span>
                        <h3>{orderId}</h3>
                        <p>{formatDate(order.orderDate || order.createdAt)}</p>
                      </div>

                      <span className={`order-status-badge ${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </div>

                    <div className="order-customer-details">
                      <div>
                        <span>Customer</span>
                        <strong>
                          {customer.name || order.customerName || "Not provided"}
                        </strong>
                      </div>

                      <div>
                        <span>Phone</span>
                        <strong>
                          {customer.phone || order.phone || "Not provided"}
                        </strong>
                      </div>

                      <div className="order-address">
                        <span>Delivery Address</span>
                        <strong>
                          {customer.address || order.address || "Not provided"}
                        </strong>
                      </div>
                    </div>

                    <div className="order-items-area">
                      <h4>Ordered Products</h4>

                      {items.length === 0 ? (
                        <p>Item details unavailable.</p>
                      ) : (
                        <ul>
                          {items.map((item, itemIndex) => (
                            <li key={item.id || itemIndex}>
                              <span>
                                {item.name || item.productName || "Product"} ×{" "}
                                {item.quantity || 1}
                              </span>
                              <strong>
                                ₹
                                {(
                                  Number(item.price || 0) *
                                  Number(item.quantity || 1)
                                ).toFixed(2)}
                              </strong>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="order-payment-details">
                      <div>
                        <span>Payment Method</span>
                        <strong>{order.paymentMethod || "Not provided"}</strong>
                      </div>

                      <div>
                        <span>Payment Status</span>
                        <strong>
                          {order.paymentStatus || "Not provided"}
                        </strong>
                      </div>

                      <div>
                        <span>Order Total</span>
                        <strong className="order-total">
                          ₹{Number(order.total || 0).toFixed(2)}
                        </strong>
                      </div>
                    </div>

                    <div className="order-status-control">
                      <label htmlFor={`status-${orderId}`}>
                        Update Order Status
                      </label>

                     
<select
  id={`status-${orderId}`}
  value={status}
  onChange={(e) =>
    updateOrderStatus(orderId, e.target.value)
  }
>
  <option value="Pending">Pending</option>
  <option value="Confirmed">Confirmed</option>
  <option value="Packed">Packed</option>
  <option value="Out for Delivery">Out for Delivery</option>
  <option value="Delivered">Delivered</option>
  <option value="Cancelled">Cancelled</option>
</select>

                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;


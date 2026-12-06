
import { useEffect, useState } from "react";
import "./App.css";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import Checkout from "./Checkout";
import MyOrders from "./MyOrders";
import TrackOrder from "./TrackOrder";
import ProductReviews from "./ProductReviews";
import Chatbot from "./Chatbot";

// Product image helper
const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=85`;

// Always use fresh image URLs instead of old saved image URLs
const getProductImage = (product) => {
  const name = (product.name || "").toLowerCase();

  if (name.includes("apple")) {
    return photo("photo-1560806887-1e4cd0b6cbd6");
  }

  if (name.includes("banana")) {
    return photo("photo-1571771894821-ce9b6c11b08e");
  }

  if (name.includes("orange")) {
    return photo("photo-1547514701-42782101795e");
  }

  if (name.includes("grape")) {
    return photo("photo-1537640538966-79f369143f8f");
  }

  if (name.includes("tomato")) {
    return photo("photo-1546094096-0df4bcaaa337");
  }

  if (name.includes("carrot")) {
    return photo("photo-1445282768818-728615cc910a");
  }

  if (name.includes("broccoli")) {
    return photo("photo-1459411621453-7b03977f4bfc");
  }

  if (name.includes("milk")) {
    return photo("photo-1563636619-e9143da7973b");
  }

  if (name.includes("cheese")) {
    return photo("photo-1486297678162-eb2a19b0a32d");
  }

  if (name.includes("butter")) {
    return photo("photo-1589985270826-4b7bb135bc9d");
  }

  if (name.includes("bread")) {
    return photo("photo-1509440159596-0249088772ff");
  }

  if (name.includes("croissant")) {
    return photo("photo-1555507036-ab1f4038808a");
  }

  const categoryImages = {
    Fruits: "photo-1619566636858-adf3ef46400b",
    Vegetables: "photo-1540420773420-3366772f4999",
    Dairy: "photo-1563636619-e9143da7973b",
    Bakery: "photo-1509440159596-0249088772ff",
  };

  return photo(
    categoryImages[product.category] ||
    "photo-1560806887-1e4cd0b6cbd6"
  );
};

const initialProducts = [
  {
    id: 1,
    name: "Fresh Apples",
    category: "Fruits",
    price: 180,
    unit: "kg",
    stock: 40,
    image: photo("photo-1560806887-1e4cd0b6cbd6"),
    rating: 4.5,
  },
  {
    id: 2,
    name: "Bananas",
    category: "Fruits",
    price: 60,
    unit: "dozen",
    stock: 50,
    image: photo("photo-1571771894821-ce9b6c11b08e"),
    rating: 4.6,
  },
  {
    id: 3,
    name: "Fresh Oranges",
    category: "Fruits",
    price: 100,
    unit: "kg",
    stock: 35,
    image: photo("photo-1547514701-42782101795e"),
    rating: 4.4,
  },
  {
    id: 4,
    name: "Fresh Grapes",
    category: "Fruits",
    price: 120,
    unit: "kg",
    stock: 30,
    image: photo("photo-1537640538966-79f369143f8f"),
    rating: 4.3,
  },
  {
    id: 5,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 40,
    unit: "kg",
    stock: 60,
    image: photo("photo-1546094096-0df4bcaaa337"),
    rating: 4.5,
  },
  {
    id: 6,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 50,
    unit: "kg",
    stock: 45,
    image: photo("photo-1445282768818-728615cc910a"),
    rating: 4.4,
  },
  {
    id: 7,
    name: "Broccoli",
    category: "Vegetables",
    price: 80,
    unit: "piece",
    stock: 25,
    image: photo("photo-1459411621453-7b03977f4bfc"),
    rating: 4.2,
  },
  {
    id: 8,
    name: "Fresh Milk",
    category: "Dairy",
    price: 35,
    unit: "litre",
    stock: 40,
    image: photo("photo-1563636619-e9143da7973b"),
    rating: 4.7,
  },
  {
    id: 9,
    name: "Cheese",
    category: "Dairy",
    price: 120,
    unit: "pack",
    stock: 20,
    image: photo("photo-1486297678162-eb2a19b0a32d"),
    rating: 4.5,
  },
  {
    id: 10,
    name: "Butter",
    category: "Dairy",
    price: 55,
    unit: "pack",
    stock: 25,
    image: photo("photo-1589985270826-4b7bb135bc9d"),
    rating: 4.4,
  },
  {
    id: 11,
    name: "Brown Bread",
    category: "Bakery",
    price: 45,
    unit: "pack",
    stock: 30,
    image: photo("photo-1509440159596-0249088772ff"),
    rating: 4.6,
  },
  {
    id: 12,
    name: "Croissants",
    category: "Bakery",
    price: 90,
    unit: "pack",
    stock: 18,
    image: photo("photo-1555507036-ab1f4038808a"),
    rating: 4.5,
  },
];

function App() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("greenbasket-products");
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("greenbasket-cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("greenbasket-orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem("greenbasket-reviews");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showMyOrders, setShowMyOrders] = useState(false);
  const [showTrackOrder, setShowTrackOrder] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedReviewProduct, setSelectedReviewProduct] =
    useState(null);

  // Save data
  useEffect(() => {
    localStorage.setItem(
      "greenbasket-products",
      JSON.stringify(products)
    );
  }, [products]);

  useEffect(() => {
    localStorage.setItem(
      "greenbasket-cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      "greenbasket-orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(
      "greenbasket-reviews",
      JSON.stringify(reviews)
    );
  }, [reviews]);

  // Keep cart quantities within available stock
  useEffect(() => {
    setCart((currentCart) =>
      currentCart
        .map((item) => {
          const product = products.find(
            (p) => String(p.id) === String(item.id)
          );

          if (!product || product.stock <= 0) return null;

          return {
            ...item,
            quantity: Math.min(item.quantity, product.stock),
            stock: product.stock,
          };
        })
        .filter(Boolean)
    );
  }, [products]);

  // Add to cart
  const addToCart = (product) => {
    if (product.stock <= 0) {
      alert("Sorry, this product is out of stock.");
      return;
    }

    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existing) {
        if (existing.quantity >= product.stock) {
          alert("You have reached the available stock limit.");
          return currentCart;
        }

        return currentCart.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        { ...product, quantity: 1 },
      ];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    const product = products.find(
      (p) => String(p.id) === String(id)
    );

    if (!product) return;

    setCart((currentCart) =>
      currentCart.map((item) => {
        if (String(item.id) !== String(id)) return item;

        if (item.quantity >= product.stock) {
          alert("No more stock available.");
          return item;
        }

        return { ...item, quantity: item.quantity + 1 };
      })
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // Place order
  const placeOrder = (order) => {
    const hasInsufficientStock = order.items.some((item) => {
      const product = products.find(
        (p) => String(p.id) === String(item.id)
      );

      return !product || product.stock < item.quantity;
    });

    if (hasInsufficientStock) {
      alert("Some products are no longer available. Please review your cart.");
      return false;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        const orderedItem = order.items.find(
          (item) => String(item.id) === String(product.id)
        );

        return orderedItem
          ? {
              ...product,
              stock: product.stock - orderedItem.quantity,
            }
          : product;
      })
    );

    setOrders((currentOrders) => [order, ...currentOrders]);
    setCart([]);
    setShowCheckout(false);

    return true;
  };

  // Cancel order and restore stock
  const cancelOrder = (orderId) => {
    const order = orders.find(
      (item) =>
        String(item.id) === String(orderId) ||
        String(item.orderId) === String(orderId)
    );

    if (!order || !["Pending", "Confirmed"].includes(order.status)) {
      alert("This order can no longer be cancelled.");
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        const orderedItem = order.items.find(
          (item) => String(item.id) === String(product.id)
        );

        return orderedItem
          ? {
              ...product,
              stock: product.stock + orderedItem.quantity,
            }
          : product;
      })
    );

    setOrders((currentOrders) =>
      currentOrders.map((item) =>
        String(item.id) === String(orderId) ||
        String(item.orderId) === String(orderId)
          ? { ...item, status: "Cancelled" }
          : item
      )
    );
  };

  // Add review
  const addReview = (newReview) => {
    const hasPurchased = orders.some(
      (order) =>
        order.status !== "Cancelled" &&
        order.items?.some(
          (item) =>
            String(item.id) === String(newReview.productId)
        )
    );

    if (!hasPurchased) {
      alert("You must purchase this product before reviewing it.");
      return;
    }

    setReviews((currentReviews) => [
      newReview,
      ...currentReviews,
    ]);

    alert("Your review has been submitted successfully!");
  };

  // Review eligibility
  const canReviewProduct = selectedReviewProduct
    ? orders.some(
        (order) =>
          order.status !== "Cancelled" &&
          order.items?.some(
            (item) =>
              String(item.id) ===
              String(selectedReviewProduct.id)
          )
      )
    : false;

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Navigation helpers
  const handleAdminLogout = () => {
    setIsAdmin(false);
    setShowAdminLogin(false);
  };

  const goToStore = () => {
    setShowAdminLogin(false);
    setShowCheckout(false);
    setShowMyOrders(false);
    setShowTrackOrder(false);
    setSelectedOrder(null);
    setSelectedReviewProduct(null);
  };

  // Admin dashboard
  if (isAdmin) {
    return (
      <AdminDashboard
        products={products}
        setProducts={setProducts}
        orders={orders}
        setOrders={setOrders}
        onLogout={handleAdminLogout}
      />
    );
  }

  // Admin login
  if (showAdminLogin) {
    return (
      <AdminLogin
        onLogin={() => {
          setIsAdmin(true);
          setShowAdminLogin(false);
        }}
        onBack={goToStore}
      />
    );
  }

  // Reviews page
  if (selectedReviewProduct) {
    return (
      <ProductReviews
        product={selectedReviewProduct}
        reviews={reviews}
        canReview={canReviewProduct}
        onAddReview={addReview}
        onBack={() => setSelectedReviewProduct(null)}
      />
    );
  }

  // Track order
  if (showTrackOrder && selectedOrder) {
    return (
      <TrackOrder
        order={selectedOrder}
        onBack={() => {
          setShowTrackOrder(false);
          setSelectedOrder(null);
        }}
      />
    );
  }

  // My orders
  if (showMyOrders) {
    return (
      <MyOrders
        orders={orders}
        onBack={goToStore}
        onTrackOrder={(order) => {
          setSelectedOrder(order);
          setShowTrackOrder(true);
        }}
        onCancelOrder={cancelOrder}
      />
    );
  }

  // Checkout
  if (showCheckout) {
    return (
      <Checkout
        cart={cart}
        onBack={() => setShowCheckout(false)}
        onPlaceOrder={placeOrder}
      />
    );
  }

  // Customer storefront
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span>🌿</span> GreenBasket
        </div>

        <div className="nav-actions">
          <button onClick={() => setShowMyOrders(true)}>
            My Orders
          </button>

          <button
            className="cart-nav-button"
            onClick={() => setShowCheckout(true)}
          >
            🛒 Cart ({cartCount})
          </button>

          <button onClick={() => setShowAdminLogin(true)}>
            Admin
          </button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-tagline">
            FRESHNESS DELIVERED TO YOUR DOOR
          </p>

          <h1>
            Fresh groceries,
            <br />
            <span>Happy living.</span>
          </h1>

          <p>
            Shop fresh fruits, vegetables, dairy and bakery
            products at GreenBasket.
          </p>

          <button
            className="hero-button"
            onClick={() =>
              document
                .getElementById("products-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Shop Now →
          </button>
        </div>
      </section>

      <main
        className="products-section"
        id="products-section"
      >
        <div className="section-heading">
          <div>
            <p className="section-subtitle">OUR COLLECTION</p>
            <h2>Explore Fresh Products</h2>
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-buttons">
          {["All", "Fruits", "Vegetables", "Dairy", "Bakery"].map(
            (category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "active" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            )
          )}
        </div>

        <div className="products-grid">
          {filteredProducts.length === 0 ? (
            <p className="no-products">
              No products found.
            </p>
          ) : (
            filteredProducts.map((product) => {
              const productReviews = reviews.filter(
                (review) =>
                  String(review.productId) ===
                  String(product.id)
              );

              const averageRating =
                productReviews.length > 0
                  ? (
                      productReviews.reduce(
                        (total, review) =>
                          total + Number(review.rating),
                        0
                      ) / productReviews.length
                    ).toFixed(1)
                  : product.rating;

              return (
                <div
                  className="product-card"
                  key={product.id}
                >
                  <div className="product-image-container">
                    <img
                      src={getProductImage(product)}
                      alt={product.name}
                      className="product-image"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = photo(
                          "photo-1560806887-1e4cd0b6cbd6"
                        );
                      }}
                    />

                    {product.stock <= 0 && (
                      <span className="stock-badge">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  <div className="product-details">
                    <p className="product-category">
                      {product.category}
                    </p>

                    <h3>{product.name}</h3>

                    <p className="product-rating">
                      ⭐ {averageRating}
                      {productReviews.length > 0 &&
                        ` (${productReviews.length})`}
                    </p>

                    <p className="product-price">
                      ₹{product.price}
                      <span> / {product.unit}</span>
                    </p>

                    <p className="product-stock">
                      {product.stock > 0
                        ? `${product.stock} available`
                        : "Currently unavailable"}
                    </p>

                    <button
                      className="add-to-cart-button"
                      onClick={() => addToCart(product)}
                      disabled={product.stock <= 0}
                    >
                      {product.stock > 0
                        ? "Add to Cart"
                        : "Out of Stock"}
                    </button>

                    <button
                      className="view-reviews-button"
                      onClick={() =>
                        setSelectedReviewProduct(product)
                      }
                    >
                      Reviews
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

            <footer className="footer">
        <h3>🌿 GreenBasket</h3>
        <p>Fresh choices. Healthy living.</p>
        <p>
          © {new Date().getFullYear()} GreenBasket. All rights reserved.
        </p>
      </footer>

      {/* GreenBasket Chatbot */}
      <Chatbot
  products={products}
  cart={cart}
  orders={orders}
  addToCart={addToCart}
  increaseQuantity={increaseQuantity}
/>
    </div>
  );
}

export default App;


















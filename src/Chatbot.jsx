

import { useState } from "react";
import "./Chatbot.css";

// Convert customer messages into a searchable format
const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim();

// Find a product by name
const findProduct = (message, products) => {
  const text = normalize(message);

  return products.find((product) => {
    const name = normalize(product.name);
    return text.includes(name) || name.includes(text);
  });
};

function Chatbot({
  products = [],
  cart = [],
  orders = [],
  addToCart,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pendingBudgetItems, setPendingBudgetItems] = useState([]);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 Welcome to GreenBasket. I can help you find products, check prices, manage your cart, track orders, and suggest groceries within your budget.",
    },
  ]);

  // Calculate the quantity of a product already in the cart
  const getCartQuantity = (productId) => {
    return cart
      .filter((item) => item.id === productId)
      .reduce((total, item) => total + Number(item.quantity || 0), 0);
  };

  // Generate grocery suggestions within the customer's budget
  const getBudgetSuggestions = (budget, category = "") => {
    const availableProducts = products
      .filter((product) => {
        const price = Number(product.price);
        const stock = Number(product.stock);

        const matchesCategory =
          !category ||
          normalize(product.category).includes(category);

        return (
          price > 0 &&
          stock > 0 &&
          matchesCategory
        );
      })
      .sort((a, b) => Number(a.price) - Number(b.price));

    let remainingBudget = budget;
    const suggestions = [];

    for (const product of availableProducts) {
      const price = Number(product.price);
      const stock = Number(product.stock);

      const quantity = Math.min(
        stock,
        Math.floor(remainingBudget / price)
      );

      if (quantity > 0) {
        suggestions.push({
          product,
          quantity,
          subtotal: quantity * price,
        });

        remainingBudget -= quantity * price;
      }
    }

    if (suggestions.length === 0) {
      return "I couldn't find products within that budget. 😊 Try increasing your budget or choosing another category.";
    }

    setPendingBudgetItems(suggestions);

    const suggestionText = suggestions
      .map(
        (item) =>
          `• ${item.product.name} × ${item.quantity} = ₹${item.subtotal.toFixed(2)}`
      )
      .join("\n");

    const total = suggestions.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );

    return `🛒 Here is a grocery suggestion within your ₹${budget} budget:\n\n${suggestionText}\n\nEstimated total: ₹${total.toFixed(2)}\nRemaining budget: ₹${remainingBudget.toFixed(2)}\n\nType "Add suggested items" to add these products to your cart.`;
  };

  // Add budget suggestions to the cart
  const addSuggestedItems = () => {
    if (pendingBudgetItems.length === 0) {
      return "Please ask me for grocery suggestions within a budget first. 😊";
    }

    let addedCount = 0;
    const unavailable = [];

    pendingBudgetItems.forEach(({ product, quantity }) => {
      const currentProduct = products.find(
        (item) => item.id === product.id
      );

      if (!currentProduct) {
        unavailable.push(product.name);
        return;
      }

      const alreadyInCart = getCartQuantity(product.id);
      const availableStock =
        Number(currentProduct.stock) - alreadyInCart;

      const quantityToAdd = Math.min(
        quantity,
        Math.max(0, availableStock)
      );

      if (quantityToAdd <= 0) {
        unavailable.push(product.name);
        return;
      }

      for (let i = 0; i < quantityToAdd; i++) {
        addToCart?.(currentProduct);
      }

      addedCount += quantityToAdd;

      if (quantityToAdd < quantity) {
        unavailable.push(product.name);
      }
    });

    setPendingBudgetItems([]);

    if (addedCount === 0) {
      return "Sorry, those products are no longer available in sufficient stock. Please check your cart and try again.";
    }

    let reply = `✅ Added ${addedCount} product item(s) from your suggested grocery list to your cart!`;

    if (unavailable.length > 0) {
      reply += `\n\nSome quantities could not be added because of stock limits: ${unavailable.join(", ")}.`;
    }

    return reply;
  };

  // Understand the customer's message
  const getReply = (message) => {
    const text = normalize(message);

    // Budget amount detection
    const budgetMatch =
      message.match(/(?:₹|rs\.?|rupees)\s*(\d+(?:\.\d+)?)/i) ||
      message.match(/(\d+(?:\.\d+)?)\s*(?:rupees|rs)\b/i);

    const budgetIntent =
      text.includes("budget") ||
      text.includes("under") ||
      text.includes("within") ||
      text.includes("what can i buy") ||
      text.includes("suggest groceries") ||
      text.includes("grocery list");

    // Add previously suggested groceries
    if (
      text.includes("add suggested items") ||
      text.includes("add suggestions") ||
      text.includes("add them to cart")
    ) {
      return addSuggestedItems();
    }

    // Budget assistant
    if (budgetIntent && budgetMatch) {
      const budget = Number(budgetMatch[1]);

      if (!Number.isFinite(budget) || budget <= 0) {
        return "Please enter a valid budget amount. For example: Suggest groceries under ₹300.";
      }

      let category = "";

      if (text.includes("vegetable")) category = "vegetable";
      else if (text.includes("fruit")) category = "fruit";
      else if (text.includes("dairy")) category = "dairy";
      else if (text.includes("bakery")) category = "bakery";

      return getBudgetSuggestions(budget, category);
    }

    // Greetings
    if (
      ["hi", "hello", "hey", "good morning", "good evening"].some(
        (word) => text === word || text.startsWith(word + " ")
      )
    ) {
      return "Hello! 😊 Welcome to GreenBasket. What groceries are you looking for today?";
    }

    // Help
    if (
      text.includes("help") ||
      text.includes("what can you do")
    ) {
      return "I can help you with:\n\n🥦 Find available products\n💰 Check product prices\n📦 Check stock availability\n🛒 Add products to your cart\n💳 Check your cart total\n📋 Track your orders\n🎯 Suggest groceries within your budget\n\nTry asking: Suggest groceries under ₹300.";
    }

    // Available products
    if (
      text.includes("available products") ||
      text.includes("show products") ||
      text.includes("what products") ||
      text.includes("what do you sell")
    ) {
      const available = products.filter(
        (product) => Number(product.stock) > 0
      );

      if (available.length === 0) {
        return "There are currently no products available.";
      }

      return `Here are our available products:\n\n${available
        .map(
          (product) =>
            `• ${product.name} - ₹${product.price} (${product.stock} in stock)`
        )
        .join("\n")}`;
    }

    // Cart summary
    if (
      text.includes("cart") ||
      text.includes("my basket")
    ) {
      if (cart.length === 0) {
        return "Your cart is currently empty. 🛒 Add some fresh groceries to get started!";
      }

      const total = cart.reduce(
        (sum, item) =>
          sum + Number(item.price) * Number(item.quantity),
        0
      );

      const cartDetails = cart
        .map(
          (item) =>
            `• ${item.name} × ${item.quantity} = ₹${(
              Number(item.price) * Number(item.quantity)
            ).toFixed(2)}`
        )
        .join("\n");

      return `Your cart contains:\n\n${cartDetails}\n\nTotal: ₹${total.toFixed(2)}`;
    }

    // Order tracking
    if (
      text.includes("my orders") ||
      text.includes("track order") ||
      text.includes("order status") ||
      text.includes("where is my order")
    ) {
      if (orders.length === 0) {
        return "You haven't placed any orders yet. Your orders will appear here after checkout.";
      }

      return `Here are your recent orders:\n\n${orders
        .slice(-5)
        .reverse()
        .map(
          (order) =>
            `• ${order.id || order.orderId || "Order"} - ${
              order.status || "Pending"
            }`
        )
        .join("\n")}\n\nVisit My Orders to see more details.`;
    }

    // Add product to cart
    if (
      text.includes("add") &&
      (text.includes("cart") || text.includes("basket"))
    ) {
      const product = findProduct(message, products);

      if (!product) {
        return "I couldn't identify that product. Please enter its exact name, such as Add Fresh Apples to cart.";
      }

      const quantityMatch = text.match(/(\d+)/);
      const quantity = quantityMatch
        ? Number(quantityMatch[1])
        : 1;

      const alreadyInCart = getCartQuantity(product.id);
      const availableStock =
        Number(product.stock) - alreadyInCart;

      if (availableStock <= 0) {
        return `Sorry, ${product.name} is currently out of stock or you've already added all available stock to your cart.`;
      }

      const quantityToAdd = Math.min(
        quantity,
        availableStock
      );

      for (let i = 0; i < quantityToAdd; i++) {
        addToCart?.(product);
      }

      if (quantityToAdd < quantity) {
        return `I added ${quantityToAdd} ${product.name} to your cart. Only that quantity was available in stock.`;
      }

      return `✅ Added ${quantityToAdd} ${product.name} to your cart!`;
    }

    // Product price
    if (
      text.includes("price") ||
      text.includes("cost") ||
      text.includes("how much")
    ) {
      const product = findProduct(message, products);

      if (product) {
        return `${product.name} costs ₹${product.price}.`;
      }

      return "Please mention the product name to check its price. 😊";
    }

    // Stock availability
    if (
      text.includes("stock") ||
      text.includes("available") ||
      text.includes("in stock")
    ) {
      const product = findProduct(message, products);

      if (product) {
        return Number(product.stock) > 0
          ? `${product.name} is available. We have ${product.stock} in stock.`
          : `Sorry, ${product.name} is currently out of stock.`;
      }

      return "Please mention a product name to check its stock availability.";
    }

    // Product information
    const product = findProduct(message, products);

    if (product) {
      return `${product.name} is available for ₹${product.price}. Current stock: ${product.stock}. Would you like me to add it to your cart?`;
    }

    // Default response
    return "I'm still learning! 😊 Try asking me about product prices, stock availability, your cart, your orders, or grocery suggestions within a budget.";
  };

  // Send customer message
  const handleSend = (message = input) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const userMessage = {
      sender: "user",
      text: trimmedMessage,
    };

    const reply = getReply(trimmedMessage);

    const botMessage = {
      sender: "bot",
      text: reply,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      botMessage,
    ]);

    setInput("");
  };

  const quickReplies = [
    "Show available products",
    "Check my cart",
    "Track my order",
    "Suggest groceries under ₹300",
  ];

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <h3>🌿 GreenBasket Assistant</h3>
              <p>Here to help you shop smarter!</p>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.sender}`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="chatbot-quick-replies">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleSend(reply)}
              >
                {reply}
              </button>
            ))}
          </div>

          <form
            className="chatbot-input-area"
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me anything..."
            />

            <button type="submit">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
      >
        {isOpen ? "×" : "💬"}
      </button>
    </div>
  );
}

export default Chatbot;








function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <a href="#" className="brand">
        <span className="brand-icon">🌿</span>
        <span>GreenBasket</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#products">Products</a>
      </div>

      <a href="#cart" className="nav-cart">
        <span>🛒</span>
        <span>Cart</span>
        <span className="cart-count">{cartCount}</span>
      </a>
    </nav>
  );
}

export default Navbar;

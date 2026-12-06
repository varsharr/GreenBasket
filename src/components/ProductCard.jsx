
function ProductCard({
  product,
  quantity,
  onAdd,
  onIncrease,
  onDecrease,
}) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="product-tag">
          {product.tag}
        </span>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-rating">
          ⭐ {product.rating}
        </p>

        <div className="product-bottom">
          <div className="product-price">
            <strong>₹{product.price}</strong>
            <span> / {product.unit}</span>
          </div>

          {quantity === 0 ? (
            <button
              className="add-button"
              onClick={() => onAdd(product)}
            >
              + Add
            </button>
          ) : (
            <div className="quantity-control">
              <button
                aria-label="Decrease quantity"
                onClick={() => onDecrease(product.id)}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                aria-label="Increase quantity"
                onClick={() => onIncrease(product.id)}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

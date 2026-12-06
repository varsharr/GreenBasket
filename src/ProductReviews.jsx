
import { useState } from "react";
import "./ProductReviews.css";

function ProductReviews({
  product,
  reviews,
  canReview,
  onAddReview,
  onBack,
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const productReviews = reviews.filter(
    (review) =>
      String(review.productId) === String(product.id)
  );

  const averageRating =
    productReviews.length > 0
      ? (
          productReviews.reduce(
            (total, review) => total + Number(review.rating),
            0
          ) / productReviews.length
        ).toFixed(1)
      : "No ratings";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!canReview) {
      alert("You must purchase this product before reviewing it.");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a review.");
      return;
    }

    const newReview = {
      id: Date.now(),
      productId: product.id,
      productName: product.name,
      rating,
      comment: comment.trim(),
      date: new Date().toISOString(),
    };

    onAddReview(newReview);
    setRating(5);
    setComment("");
  };

  return (
    <div className="reviews-page">
      <button className="reviews-back-button" onClick={onBack}>
        ← Back to Store
      </button>

      <div className="product-reviews">
        <h2>{product.name}</h2>

        <div className="reviews-heading">
          <h3>Customer Reviews</h3>
          <p>
            ⭐ {averageRating} ({productReviews.length} reviews)
          </p>
        </div>

        {canReview ? (
          <form className="review-form" onSubmit={handleSubmit}>
            <label>Rate this product</label>

            <div className="star-selector">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={star <= rating ? "star active" : "star"}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                >
                  ★
                </button>
              ))}
            </div>

            <label htmlFor="review-comment">
              Write your review
            </label>

            <textarea
              id="review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this product..."
              rows="3"
            />

            <button type="submit" className="submit-review-button">
              Submit Review
            </button>
          </form>
        ) : (
          <p className="review-purchase-message">
            Purchase this product to unlock the review form.
          </p>
        )}

        <div className="reviews-list">
          {productReviews.length === 0 ? (
            <p className="no-reviews">
              No reviews yet. Be the first to review!
            </p>
          ) : (
            productReviews.map((review) => (
              <div className="review-card" key={review.id}>
                <div className="review-card-top">
                  <strong>Customer</strong>
                  <span>
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </span>
                </div>

                <p>{review.comment}</p>

                <small>
                  {new Date(review.date).toLocaleDateString()}
                </small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductReviews;


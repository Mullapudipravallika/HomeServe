import { useState } from 'react';

function BookingReview({ booking, token, onReviewed }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReview = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/bookings/${booking.id}/review/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({
            rating,
            comment,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        onReviewed(data);
        alert("Review submitted successfully!");
      } else {
        setError(
          data.error ||
          data.rating?.[0] ||
          data.comment?.[0] ||
          "Unable to submit review."
        );
      }
    } catch (error) {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  if (booking.status !== 'Completed') {
    return null;
  }

  if (booking.review) {
    return (
      <div>
        <h4>Your Review</h4>
        <p style={{ color: '#eab308', fontSize: '24px' }}>
          {'★'.repeat(booking.review.rating)}
          {'☆'.repeat(5 - booking.review.rating)}
        </p>
        <p>{booking.review.comment}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleReview}>

      <h4>Rate your service</h4>

      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`Rate ${star} stars`}
            aria-pressed={rating === star}
            onClick={() => setRating(star)}
            style={{
              background: 'transparent',
              color: star <= rating ? '#eab308' : '#cbd5e1',
              fontSize: '28px',
              padding: '4px',
              margin: '0',
            }}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        placeholder="Write your feedback..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        maxLength={500}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '8px',
          boxSizing: 'border-box'
        }}
      />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <button
        type="submit"
        disabled={loading || rating === 0}
      >
        {loading ? 'Submitting...' : 'Submit Review'}
      </button>

    </form>
  );
}

export default BookingReview;
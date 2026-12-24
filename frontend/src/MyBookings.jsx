import { useState, useEffect } from 'react';
import BookingReview from './BookingReview'; 
function MyBookings({ token }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/bookings/", {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load bookings.");
        }
        return response.json();
      })
      .then((data) => {
        setBookings(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    setCancellingId(bookingId);
    setError('');

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/bookings/${bookingId}/cancel/`,
        {
          method: "POST",
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setBookings((previousBookings) =>
          previousBookings.map((booking) =>
            booking.id === bookingId ? data : booking
          )
        );

        alert("Booking cancelled successfully!");
      } else {
        setError(data.error || "Unable to cancel booking.");
      }

    } catch (error) {
      setError("Unable to connect to the server.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section className="services-section" id="my-bookings">

      <div className="section-heading">
        <h2>My Bookings</h2>
        <p>View and track your service bookings.</p>
      </div>

      {loading && <p>Loading your bookings...</p>}

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      {!loading && !error && bookings.length === 0 && (
        <p>You have no bookings yet.</p>
      )}

      <div className="service-grid">

        {bookings.map((booking) => (
          <div className="service-card" key={booking.id}>

            <div className="service-icon">📋</div>

            <h3>{booking.category_name}</h3>

            <p>Booking ID: #{booking.id}</p>
            <p>Provider: {booking.provider_name}</p>
            <p>Booking Date: {booking.booking_date}</p>

            <p>
  Status: <span
    style={{
      padding: '6px 12px',
      borderRadius: '20px',
      fontWeight: '600',
      backgroundColor: {
        Pending: '#fef3c7',
        Confirmed: '#dbeafe',
        Completed: '#dcfce7',
        Cancelled: '#fee2e2',
      }[booking.status],
      color: {
        Pending: '#92400e',
        Confirmed: '#1d4ed8',
        Completed: '#166534',
        Cancelled: '#b91c1c',
      }[booking.status],
    }}
  >
    {booking.status}
  </span>
</p> 
<BookingReview
  booking={booking}
  token={token}
  onReviewed={(review) => {
    setBookings((previousBookings) =>
      previousBookings.map((item) =>
        item.id === booking.id
          ? { ...item, review }
          : item
      )
    );
  }}
/> 
            {['Pending', 'Confirmed'].includes(booking.status) && (
              <button
                style={{ backgroundColor: '#b91c1c' }}
                disabled={cancellingId !== null}
                onClick={() => handleCancel(booking.id)}
              >
                {cancellingId === booking.id
                  ? 'Cancelling...'
                  : 'Cancel Booking'}
              </button>
            )}

          </div>
        ))}

      </div>
    </section>
  );
}

export default MyBookings; 
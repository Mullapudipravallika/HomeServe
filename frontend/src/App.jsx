import { useState, useEffect } from 'react';
import './App.css';
import AuthForm from './AuthForm';
import MyBookings from './MyBookings';

const services = [
  {
    icon: '🔧',
    name: 'Plumbing',
    description: 'Pipe repairs, leaks and installations'
  },
  {
    icon: '⚡',
    name: 'Electrical',
    description: 'Wiring, repairs and electrical work'
  },
  {
    icon: '🧹',
    name: 'Cleaning',
    description: 'Home and deep cleaning services'
  },
  {
    icon: '❄️',
    name: 'AC Repair',
    description: 'AC servicing and maintenance'
  },
  {
    icon: '🎨',
    name: 'Painting',
    description: 'Interior and exterior painting'
  },
  {
    icon: '🛠️',
    name: 'Carpentry',
    description: 'Furniture repairs and installations'
  },
];

function App() {

  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAuth, setShowAuth] = useState(false); 
  const [session, setSession] = useState(null); 
  const [showBookings, setShowBookings] = useState(false); 
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);

  const [bookingForm, setBookingForm] = useState({  
    customer_name: '',
    customer_phone: '',
    service_address: '',
    booking_date: '',
  });

  // Fetch categories from Django
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/categories/")
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
        console.log("Categories:", data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }, []);

  // Fetch providers based on category
  useEffect(() => {
    if (!selectedCategory) return;

    fetch(
      `http://127.0.0.1:8000/api/providers/?category=${selectedCategory.id}`
    )
      .then((response) => response.json())
      .then((data) => {
        setProviders(data);
        console.log("Providers:", data);
      })
      .catch((error) => {
        console.error("Error fetching providers:", error);
      });
  }, [selectedCategory]);

  // Submit booking
  const handleLogout = async () => {
  if (!session) return;

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/logout/",
      {
        method: "POST",
        headers: {
          Authorization: `Token ${session.token}`,
        },
      }
    );

    if (!response.ok && response.status !== 401) {
      throw new Error("Server logout failed.");
    }

  } catch (error) {
    alert(
      "Local session cleared, but server logout could not be confirmed."
    );
  } finally {
    setSession(null);
    setShowAuth(false);
    setShowBookings(false);
    setSelectedProvider(null);

    setBookingForm({
      customer_name: '',
      customer_phone: '',
      service_address: '',
      booking_date: '',
    });
  }
}; 
  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/bookings/",
        {
          method: "POST",
          headers: {
  "Content-Type": "application/json",
  ...(session ? {
    Authorization: `Token ${session.token}`
  } : {}),
}, 
          body: JSON.stringify({
            ...bookingForm,
            provider: selectedProvider.id,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Booking submitted successfully!");
        console.log("Booking:", data);

        setBookingForm({
          customer_name: '',
          customer_phone: '',
          service_address: '',
          booking_date: '',
        });

        setSelectedProvider(null);

      } else {
       alert(
  data.booking_date?.[0] ||
  data.provider?.[0] ||
  "Booking failed. Please check your details."
); 
        console.error("Booking error:", data);
      }

    } catch (error) {
      console.error("Server error:", error);
      alert("Unable to connect to the server.");
    }
  };

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <a className="logo" href="/">
          HomeServe<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>

     {session ? (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  }}>
    <span>Welcome, {session.username}</span>
<button
  className="login-btn"
  onClick={() => {
    setShowBookings(!showBookings);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }}
>
  {showBookings ? 'Close Bookings' : 'My Bookings'}
</button> 
    <button
  className="login-btn"
  onClick={handleLogout}
>
  Logout
</button> 
  </div>
) : (
  <button
    className="login-btn"
    onClick={() => setShowAuth(!showAuth)}
  >
    {showAuth ? 'Close' : 'Login'}
  </button>
)} 
      </header>

      <main>
        {showAuth && (
  <AuthForm
    onLogin={(userSession) => {
      setSession(userSession);
      setShowAuth(false);
    }}
  />
)} 

        {/* Hero Section */}
        {session && showBookings && (
  <MyBookings token={session.token} />
)} 
        <section className="hero" id="home">
          <div className="hero-content">

            <p className="tagline">
              YOUR HOME, OUR PRIORITY
            </p>

            <h1>
              Reliable Home Services,
              <span> Just a Click Away.</span>
            </h1>

            <p className="hero-description">
              Find trusted professionals for all your home needs.
              Easy booking, reliable service and peace of mind.
            </p>

            <div className="search-box">
              <input
   placeholder="What service do you need?"
  value={searchQuery}
  onChange={(e) => {
  setSearchQuery(e.target.value);
  setSelectedCategory(null);
  setSelectedProvider(null);
  setProviders([]);
}} 
/>

              <button
                onClick={() =>
                  document
                    .getElementById('services')
                    .scrollIntoView({
                      behavior: 'smooth'
                    })
                }
              >
                Explore Services
              </button>
            </div>

            <p className="trust-text">
              ✓ Convenient booking &nbsp; ✓ Trusted providers
            </p>

          </div>
        </section>

        {/* Service Categories */}
        <section
          className="services-section"
          id="services"
        >

          <div className="section-heading">
            <p className="tagline">WHAT WE OFFER</p>

            <h2>Explore Our Services</h2>

            <p>
              Everything your home needs, all in one place.
            </p>
          </div>
{categories.length > 0 &&
  !categories.some((category) =>
    category.name.toLowerCase().includes(
      searchQuery.trim().toLowerCase()
    )
  ) && (
    <p style={{ textAlign: 'center' }}>
      No matching services found. Try another search.
    </p>
  )}

          <div className="service-grid">

            {categories
  .filter((category) =>
    category.name.toLowerCase().includes(
      searchQuery.trim().toLowerCase()
    )
  )
  .map((category) => {  

              const service = services.find(
                (item) => item.name === category.name
              );

              return (
                <div
                  className="service-card"
                  key={category.id}
                >

                  <div className="service-icon">
                    {service?.icon || '🛠️'}
                  </div>

                  <h3>{category.name}</h3>

<p>
  {category.description || service?.description}
</p>

<a
  href="#providers"
  onClick={(e) => {
    e.preventDefault();

    setSelectedCategory(category);
    setSelectedProvider(null);

    setTimeout(() => {
      document
        .getElementById('providers')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  }}
>
  Explore →
</a>


                </div>
              );
            })}

          </div>

        </section>

        {/* Service Providers */}
        {selectedCategory && (
          <section
            className="services-section"
            id="providers"
          >

            <div className="section-heading">

              <h2>
                {selectedCategory.name} Providers
              </h2>

              <p>
                Find available service professionals.
              </p>

            </div>

            <div className="service-grid">

              {providers.map((provider) => (
                <div
                  className="service-card"
                  key={provider.id}
                >

                  <div className="service-icon">
                    👷
                  </div>

                  <h3>{provider.name}</h3>
                  {provider.review_count > 0 ? (
  <p>
    <span style={{ color: '#eab308', fontSize: '20px' }}>
      ★
    </span>

    {' '}{Number(provider.average_rating).toFixed(1)}

    {' '}({provider.review_count} {provider.review_count === 1
      ? 'review'
      : 'reviews'})
  </p>
) : (
  <p>No reviews yet</p>
)} 

                  <p>
                    Location: {provider.area}
                  </p>

                  <p>
                    ₹{provider.hourly_rate} / hour
                  </p>

                  <p
                    style={{
                      color: provider.is_available
                        ? 'green'
                        : 'red',
                      fontWeight: '600',
                    }}
                  >
                    {provider.is_available
                      ? 'Available'
                      : 'Not Available'}
                  </p>

                  <button
                    disabled={!provider.is_available}
                    onClick={() => {
                      if (!session) {
  alert("Please login before booking a service.");
  setShowAuth(true);

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  return;
}

setSelectedProvider(provider); 

                      console.log(
                        "Selected provider:",
                        provider
                      );
                    }}
                  >
                    {provider.is_available
                      ? 'Book Now'
                      : 'Unavailable'}
                  </button>

                </div>
              ))}

            </div>

            {providers.length === 0 && (
              <p>No providers found.</p>
            )}

          </section>
        )}

        {/* Booking Form */}
        {selectedProvider && (
          <section
            className="services-section"
            id="booking"
          >

            <div className="section-heading">

              <h2>Book a Service</h2>

              <p>
                Booking with {selectedProvider.name}
              </p>

            </div>

            <form
              className="booking-form"
              onSubmit={handleBooking}
            >

              <label>Customer Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={bookingForm.customer_name}
                onChange={(e) =>
                  setBookingForm({
                    ...bookingForm,
                    customer_name: e.target.value,
                  })
                }
                maxLength={150}
                required
              />

              <label>Phone Number</label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={bookingForm.customer_phone}
                onChange={(e) =>
                  setBookingForm({
                    ...bookingForm,
                    customer_phone: e.target.value,
                  })
                }
                maxLength={15}
                required
              />

              <label>Service Address</label>

              <textarea
                placeholder="Enter your complete address"
                value={bookingForm.service_address}
                onChange={(e) =>
                  setBookingForm({
                    ...bookingForm,
                    service_address: e.target.value,
                  })
                }
                required
              />

              <label>Booking Date</label>

              <input
                type="date"
                value={bookingForm.booking_date}
                onChange={(e) =>
                  setBookingForm({
                    ...bookingForm,
                    booking_date: e.target.value,
                  })
                }
                required
              />

              <button type="submit">
                Confirm Booking
              </button>

            </form>

          </section>
        )}

        {/* About Section */}
        <section
          className="about-section"
          id="about"
        >

          <p className="tagline">
            WHY HOMESERVE?
          </p>

          <h2>Making Home Care Simple</h2>

          <p>
            Discover convenient home services through
            one simple platform.
          </p>

        </section>

      </main>

      {/* Footer */}
      <footer>
        <p>
          © 2026 HomeServe. Built with care for your home.
        </p>
      </footer>

    </div>
  );
}

export default App;
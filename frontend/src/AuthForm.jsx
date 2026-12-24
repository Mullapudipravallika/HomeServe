import { useState } from 'react';

function AuthForm({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const endpoint = isRegister ? 'register' : 'login';

    const formData = isRegister
      ? { username, email, password }
      : { username, password };

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/${endpoint}/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setPassword('');

        if (isRegister) {
          setIsRegister(false);
          setMessage('Account created successfully! Please login.');
        } else if (data.token) {
          onLogin({
            username,
            token: data.token,
          });

          alert('Login successful!');
        }
      } else {
        setError(
          data.username?.[0] ||
          data.email?.[0] ||
          data.password?.[0] ||
          data.non_field_errors?.[0] ||
          'Something went wrong. Please try again.'
        );
      }
    } catch (error) {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="services-section" id="auth">

      <div className="section-heading">
        <h2>
          {isRegister ? 'Create an Account' : 'Welcome to HomeServe'}
        </h2>

        <p>
          {isRegister
            ? 'Register as a new customer'
            : 'Login to your customer account'}
        </p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>

        <label>Username</label>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        {isRegister && (
          <>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </>
        )}

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        {message && (
          <p style={{ color: 'green' }}>{message}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading
            ? 'Please wait...'
            : isRegister
              ? 'Register'
              : 'Login'}
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
            setMessage('');
            setPassword('');
          }}
        >
          {isRegister
            ? 'Already have an account? Login'
            : 'New customer? Register'}
        </button>

      </form>
    </section>
  );
}

export default AuthForm; 
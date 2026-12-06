
import { useState } from "react";
import "./AdminLogin.css";

function AdminLogin({ onLogin, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      email.trim() === "admin@greenbasket.com" &&
      password === "admin123"
    ) {
      setError("");
      onLogin();
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-logo">🌿</div>

        <h1>GreenBasket</h1>
        <h2>Admin Login</h2>

        <p className="admin-subtitle">
          Login to manage your grocery store inventory.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="admin-error">{error}</p>}

          <button type="submit" className="admin-login-button">
            Login to Dashboard
          </button>
        </form>

        <button
          type="button"
          className="admin-back-button"
          onClick={onBack}
        >
          ← Back to Store
        </button>

        <div className="admin-login-footer">
          GreenBasket Admin Portal
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;


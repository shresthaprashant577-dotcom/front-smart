import { useState } from "react";
import { Link } from "react-router-dom";
import "./Forgetpassword.css";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb orb-a" />
        <div className="auth-orb orb-b" />
      </div>

      <div className="auth-shell single">
        <section className="auth-card">
          <div className="auth-header">
            <h2>Forgot Password</h2>
            <p>Enter your email to reset your password</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="auth-btn">
                Send Reset Link
              </button>
            </form>
          ) : (
            <div className="success-message">
              Check your email for reset instructions.
            </div>
          )}

          <span className="auth-footer">
            <Link to="/login">Back to Login</Link>
          </span>
        </section>
      </div>
    </div>
  );
};

export default ForgetPassword;

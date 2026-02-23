import { useState } from "react";
import { Link } from "react-router-dom";
import "./Forgetpassword.css";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email.includes('@')) {
      alert("Email must contain @");
      return;
    }
    
    alert(`Password reset link has been sent to ${email}`);
    setEmail("");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Forgot Password? 🔒</h2>
        <p>Enter your email to reset your password</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="auth-btn">Send Reset Link</button>
        </form>

        <span className="auth-footer">
          Remember your password? <Link to="/login">Login</Link>
        </span>
      </div>
    </div>
  );
};

export default ForgetPassword;

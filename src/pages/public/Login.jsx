import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import visibilityIcon from "../../assets/visibility.png";
import invisibilityIcon from "../../assets/invisibility.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleForgotPassword = () => {
    const resetEmail = prompt("Enter your email address to reset password:");
    if (resetEmail) {
      if (resetEmail.includes('@')) {
        alert(`Password reset link has been sent to ${resetEmail}`);
      } else {
        alert("Please enter a valid email address with @");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (email && password) {
      // Admin credentials
      if (email === "admin@gmail.com" && password === "admin123") {
        alert("Admin Login successful!");
        navigate("/admindashboard");
      }
      // Regular user login
      else {
        alert("Login successful!");
        navigate("/dashboard");
      }
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back ☕</h2>
        <p>Login to your BiteBrew account</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group password-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <img 
                src={showPassword ? visibilityIcon : invisibilityIcon}
                alt="toggle"
                className="toggle-password" 
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>
          </div>

          <div className="forgot-password">
            <span onClick={handleForgotPassword}>Forgot Password?</span>
          </div>

          <button type="submit" className="auth-btn">Login</button>
        </form>

        <span className="auth-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </span>
      </div>
    </div>
  );
};

export default Login;
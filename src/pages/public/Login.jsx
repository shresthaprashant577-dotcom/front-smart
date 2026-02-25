import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import visibilityIcon from "../../assets/visibility.png";
import invisibilityIcon from "../../assets/invisibility.png";
import { useApi } from "../../hooks/useApi";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { loading, error, callApi } = useApi();

  const handleForgotPassword = () => {
    navigate("/auth/forgot-password");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const response = await callApi("POST", "/auth/login", { email, password });

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));
      localStorage.setItem("role", response.user?.role || "");

      alert("Login successful!");

      if (response.user.role === "ADMIN") {
        navigate("/admindashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      alert(error || "Login failed!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-orb orb-a" />
        <div className="auth-orb orb-b" />
      </div>

      <div className="auth-shell">
        <section className="auth-brand">
          <div className="brand-header">
            <div className="brand-logo">?</div>
            <div>
              <div className="brand-name">SmartCafe</div>
              <div className="brand-tag">Brewed Smarter, Served Better</div>
            </div>
          </div>

          <h1>Welcome Back</h1>
          <p>Sign in and keep your smart ordering experience running smoothly.</p>

          <div className="brand-benefits">
            <div className="benefit-card">
              <div className="benefit-icon">?</div>
              <div>
                <h4>Quick Ordering</h4>
                <span>Your favorites saved and ready.</span>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">??</div>
              <div>
                <h4>Earn Rewards</h4>
                <span>Every order gets you closer to perks.</span>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">??</div>
              <div>
                <h4>Member Exclusive</h4>
                <span>Special deals for SmartCafe members.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-header">
            <h2>Welcome Back</h2>
            <p>Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group password-group">
              <div className="input-label-row">
                <label>Password</label>
                <button type="button" className="link-btn" onClick={handleForgotPassword}>
                  Forgot password?
                </button>
              </div>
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

            <div className="remember-row">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me for 30 days
              </label>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Logging in..." : "Sign In"}
            </button>

            <div className="divider"><span>or</span></div>

            <div className="social-grid">
              <button type="button" className="social-btn">Continue with Google</button>
              <button type="button" className="social-btn">Continue with Facebook</button>
            </div>
          </form>

          <span className="auth-footer">
            Don&#39;t have an account? <Link to="/register">Sign up</Link>
          </span>
        </section>
      </div>
    </div>
  );
};

export default Login;

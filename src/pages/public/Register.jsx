import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import visibilityIcon from "../../assets/visibility.png";
import invisibilityIcon from "../../assets/invisibility.png";
import { useApi } from "../../hooks/useApi";

const Register = () => {
  const navigate = useNavigate();
  const { loading, error, callApi } = useApi();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    role: "Customer"
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const validateEmail = (value) => {
    if (value && !value.includes('@')) {
      setErrors(prev => ({ ...prev, email: "Email must contain @" }));
      return false;
    }
    setErrors(prev => ({ ...prev, email: "" }));
    return true;
  };

  const validatePassword = (value) => {
    if (value.length > 0 && value.length < 6) {
      setErrors(prev => ({ ...prev, password: "Password must be at least 6 characters" }));
      return false;
    }
    setErrors(prev => ({ ...prev, password: "" }));
    return true;
  };

  const validatePhone = (value) => {
    if (value.length > 10) {
      setErrors(prev => ({ ...prev, phone: "Phone number cannot be more than 10 digits" }));
    } else if (value.length > 0 && value.length < 10) {
      setErrors(prev => ({ ...prev, phone: "Phone number must be 10 digits" }));
    } else {
      setErrors(prev => ({ ...prev, phone: "" }));
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(value);
    validatePhone(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      alert("Email must contain @");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }
    
    if (password !== confirmPassword) {
      setErrors(prev => ({ ...prev, password: "Passwords do not match" }));
      alert("Passwords do not match!");
      return;
    }
    
    if (phone.length !== 10) {
      setErrors(prev => ({ ...prev, phone: "Phone number must be exactly 10 digits" }));
      alert("Phone number must be exactly 10 digits!");
      return;
    }
    
    try {
      const userData = {
        ...formData,
        email,
        phone,
        password
      };
      
     await callApi("POST", "/api/auth/register", userData);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert(error || "Registration failed!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card register-card">
        <h2>Create Account ☕</h2>
        <p>Join SmartCafe and order smarter</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              placeholder="Your full name" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required 
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                validateEmail(e.target.value);
              }}
              onBlur={(e) => validateEmail(e.target.value)}
              required 
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input 
              type="tel" 
              placeholder="Your phone number" 
              value={phone}
              onChange={handlePhoneChange}
              required 
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>

          <div className="input-group">
            <label>Date of Birth</label>
            <input 
              type="date" 
              value={formData.dob}
              onChange={(e) => setFormData({...formData, dob: e.target.value})}
              required 
            />
          </div>

          <div className="input-group">
            <label>Address</label>
            <input 
              type="text" 
              placeholder="Your address" 
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              required 
            />
          </div>

          <div className="input-group password-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Create password" 
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  validatePassword(e.target.value);
                }}
                onBlur={(e) => validatePassword(e.target.value)}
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

          <div className="input-group password-group">
            <label>Confirm Password</label>
            <div className="password-wrapper">
              <input 
                type={showConfirmPassword ? "text" : "password"} 
                placeholder="Confirm password" 
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setErrors(prev => ({ ...prev, password: "" }));
                }}
                required 
              />
              <img 
                src={showConfirmPassword ? visibilityIcon : invisibilityIcon}
                alt="toggle"
                className="toggle-password" 
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            </div>
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <div className="input-group">
            <label>User Role</label>
            <select 
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              required
              disabled
            >
              <option>Customer</option>
            </select>
          </div>

          <div className="checkbox-group">
            <input type="checkbox" required />
            <span>I agree to the terms & conditions</span>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <span className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </span>
      </div>
    </div>
  );
};

export default Register;

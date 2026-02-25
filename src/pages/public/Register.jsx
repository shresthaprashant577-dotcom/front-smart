import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";
import visibilityIcon from "../../assets/visibility.png";
import invisibilityIcon from "../../assets/invisibility.png";
import { useApi } from "../../hooks/useApi";
import { z } from "zod";

const Register = () => {
  const navigate = useNavigate();
  const { loading, error, callApi } = useApi();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    favoriteFood: "",
    howDidYouFindUs: "",
    role: "CUSTOMER"
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const registerSchema = z
    .object({
      firstName: z.string().min(1, "First name is required"),
      lastName: z.string().min(1, "Last name is required"),
      email: z.string().email("Enter a valid email"),
      phone: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits"),
      address: z.string().min(1, "Address is required"),
      favoriteFood: z.string().min(1, "Favorite food is required"),
      howDidYouFindUs: z.enum(["FRIENDS_FAMILY", "SOCIAL_MEDIA", "GOOGLE", "WALK_IN", "OTHER"], {
        errorMap: () => ({ message: "Please select how you found us" }),
      }),
      password: z.string().min(6, "Password must be at least 6 characters"),
      confirmPassword: z.string().min(1, "Confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(value);
    setErrors(prev => ({ ...prev, phone: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = registerSchema.safeParse({
      ...formData,
      email,
      phone,
      password,
      confirmPassword,
    });

    if (!validation.success) {
      const fieldErrors = {};
      validation.error.issues.forEach((issue) => {
        const key = issue.path[0];
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      alert(validation.error.issues[0]?.message || "Please fix the form errors.");
      return;
    }

    try {
      const userData = {
        ...formData,
        email,
        phone,
        password
      };

      await callApi("POST", "/auth/register", userData);
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      alert(error || "Registration failed!");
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

          <h1>Order Smarter, Enjoy Better</h1>
          <p>
            Personalized recommendations, faster pickup, and a queue-free cafe experience.
          </p>

          <div className="brand-benefits">
            <div className="benefit-card">
              <div className="benefit-icon">?</div>
              <div>
                <h4>Personalized Picks</h4>
                <span>Your favorites, always ready.</span>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">??</div>
              <div>
                <h4>Skip the Queue</h4>
                <span>Order ahead and pick up fast.</span>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">??</div>
              <div>
                <h4>Member Rewards</h4>
                <span>Earn perks with every order.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-header">
            <h2>Create Account</h2>
            <p>Join SmartCafe and order smarter</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-row">
              <div className="input-group">
                <label>First Name</label>
                <input
                  type="text"
                  placeholder="Your first name"
                  value={formData.firstName}
                  onChange={(e) => {
                    setFormData({...formData, firstName: e.target.value});
                    setErrors(prev => ({ ...prev, firstName: "" }));
                  }}
                  required
                />
                {errors.firstName && <span className="error-text">{errors.firstName}</span>}
              </div>

              <div className="input-group">
                <label>Last Name</label>
                <input
                  type="text"
                  placeholder="Your last name"
                  value={formData.lastName}
                  onChange={(e) => {
                    setFormData({...formData, lastName: e.target.value});
                    setErrors(prev => ({ ...prev, lastName: "" }));
                  }}
                  required
                />
                {errors.lastName && <span className="error-text">{errors.lastName}</span>}
              </div>
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors(prev => ({ ...prev, email: "" }));
                }}
                required
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="input-row">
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
                <label>Favorite Food</label>
                <input
                  type="text"
                  placeholder="Your favorite food"
                  value={formData.favoriteFood}
                  onChange={(e) => {
                    setFormData({...formData, favoriteFood: e.target.value});
                    setErrors(prev => ({ ...prev, favoriteFood: "" }));
                  }}
                  required
                />
                {errors.favoriteFood && <span className="error-text">{errors.favoriteFood}</span>}
              </div>
            </div>

            <div className="input-group">
              <label>Address</label>
              <input
                type="text"
                placeholder="Your address"
                value={formData.address}
                onChange={(e) => {
                  setFormData({...formData, address: e.target.value});
                  setErrors(prev => ({ ...prev, address: "" }));
                }}
                required
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <div className="input-group">
              <label>How did you find us?</label>
              <select
                value={formData.howDidYouFindUs}
                onChange={(e) => {
                  setFormData({...formData, howDidYouFindUs: e.target.value});
                  setErrors(prev => ({ ...prev, howDidYouFindUs: "" }));
                }}
                required
              >
                <option value="" disabled>Select one</option>
                <option value="FRIENDS_FAMILY">Friends/Family</option>
                <option value="SOCIAL_MEDIA">Social Media</option>
                <option value="GOOGLE">Google</option>
                <option value="WALK_IN">Walk-in</option>
                <option value="OTHER">Other</option>
              </select>
              {errors.howDidYouFindUs && <span className="error-text">{errors.howDidYouFindUs}</span>}
            </div>

            <div className="input-row">
              <div className="input-group password-group">
                <label>Password</label>
                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors(prev => ({ ...prev, password: "" }));
                    }}
                    required
                  />
                  <img
                    src={showPassword ? visibilityIcon : invisibilityIcon}
                    alt="toggle"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </div>
                {errors.password && <span className="error-text">{errors.password}</span>}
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
                      setErrors(prev => ({ ...prev, confirmPassword: "" }));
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
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              </div>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>

          <span className="auth-footer">
            Already have an account? <Link to="/login">Log in</Link>
          </span>
        </section>
      </div>
    </div>
  );
};

export default Register;

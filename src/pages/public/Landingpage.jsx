import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Landingpage.css";

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "50+", label: "Menu Items" },
  { value: "4.9★", label: "Average Rating" },
  { value: "15min", label: "Avg Delivery" },
];

const popularItems = [
  {
    name: "Espresso",
    price: "NPR 180",
    rating: "4.8",
    img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=600&fit=crop",
  },
  {
    name: "Latte",
    price: "NPR 300",
    rating: "4.9",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop",
  },
  {
    name: "Brownie",
    price: "NPR 200",
    rating: "4.8",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop",
  },
  {
    name: "Club Sandwich",
    price: "NPR 380",
    rating: "4.6",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&h=600&fit=crop",
  },
];

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Regular Customer",
    text: "BiteBrew's ordering system is so smooth — I skip the queue every morning. Best latte in Kathmandu!",
    avatar: "AS",
  },
  {
    name: "Priya Adhikari",
    role: "Food Blogger",
    text: "The food quality is consistent and the app makes reordering my favorites effortless. Highly recommend!",
    avatar: "PA",
  },
  {
    name: "Bikash Thapa",
    role: "Office Worker",
    text: "Delivery to Thamel is always on time. The cold brew keeps me going through long meetings.",
    avatar: "BT",
  },
];

export default function LandingPage() {
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-header__inner">
          <div className="landing-logo">BiteBrew</div>
          <nav className="landing-nav">
            <button type="button" onClick={() => scrollToSection("features")}>Features</button>
            <button type="button" onClick={() => scrollToSection("menu")}>Menu</button>
            <button type="button" onClick={() => scrollToSection("reviews")}>Reviews</button>
          </nav>
          <div className="landing-actions">
            <Link to="/login" className="btn ghost">Sign In</Link>
            <Link to="/register" className="btn primary">Get Started</Link>
          </div>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-hero__bg" />
        <div className="landing-hero__inner">
          <div className="landing-hero__content">
            <span className="pill">Nepal's Smartest Café</span>
            <h1>
              Your Perfect Cup,
              <span>One Tap Away</span>
            </h1>
            <p>
              Skip the queue. Browse our menu, customize your order, and pick it up fresh — or get it delivered to your doorstep in Kathmandu.
            </p>
            <div className="landing-hero__buttons">
              <Link to="/menu" className="btn primary">Order Now</Link>
              <Link to="/register" className="btn outline">Create Account</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-stats">
        <div className="landing-stats__inner">
          {stats.map((stat) => (
            <div key={stat.label} className="landing-stat">
              <div className="landing-stat__value">{stat.value}</div>
              <div className="landing-stat__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="landing-section">
        <div className="section-head">
          <span>Why BiteBrew</span>
          <h2>Crafted for Café Lovers</h2>
          <p>Quality, speed, and convenience — all in one place.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⏱</div>
            <h3>Quick Orders</h3>
            <p>Order ahead and skip the wait. Your coffee is ready when you arrive.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">★</div>
            <h3>Today's Specials</h3>
            <p>Discover daily specials and seasonal blends curated by our baristas.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your favorites delivered fresh across Kathmandu valley.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payments</h3>
            <p>Pay with COD, Khalti, or eSewa — safe and hassle-free.</p>
          </div>
        </div>
      </section>

      <section id="menu" className="landing-section alt">
        <div className="section-head">
          <span>Our Menu</span>
          <h2>Customer Favorites</h2>
          <p>The most loved items from our menu, handpicked by thousands of happy customers.</p>
        </div>
        <div className="menu-grid">
          {popularItems.map((item) => (
            <div key={item.name} className="menu-card">
              <div className="menu-img">
                <img src={item.img} alt={item.name} />
                <span className="menu-rating">★ {item.rating}</span>
              </div>
              <div className="menu-body">
                <h4>{item.name}</h4>
                <span>{item.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="menu-cta">
          <Link to="/menu" className="btn outline">View Full Menu</Link>
        </div>
      </section>

      <section className="landing-section">
        <div className="section-head">
          <span>Simple Process</span>
          <h2>How It Works</h2>
        </div>
        <div className="process-grid">
          <div className="process-step">
            <div className="process-icon">1</div>
            <h3>Browse &amp; Order</h3>
            <p>Explore our menu, pick your favorites, and add them to your cart.</p>
          </div>
          <div className="process-step">
            <div className="process-icon">2</div>
            <h3>Choose Pickup or Delivery</h3>
            <p>Pick up at the café or get it delivered across Kathmandu valley.</p>
          </div>
          <div className="process-step">
            <div className="process-icon">3</div>
            <h3>Enjoy Fresh</h3>
            <p>Track your order in real-time and enjoy it piping hot.</p>
          </div>
        </div>
      </section>

      <section id="reviews" className="landing-section alt">
        <div className="section-head">
          <span>Testimonials</span>
          <h2>Loved by Kathmandu</h2>
          <p>Here's what our customers have to say.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card">
              <div className="quote">“</div>
              <p>{t.text}</p>
              <div className="testimonial-user">
                <div className="avatar">{t.avatar}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">BiteBrew</div>
            <p>Nepal's smartest café ordering system. Fresh coffee, great food, zero queues.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <Link to="/menu">Menu</Link>
            <Link to="/dashboard/orders">My Orders</Link>
            <Link to="/login">Sign In</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <span>Thamel, Kathmandu, Nepal</span>
            <span>support@bitebrew.com.np</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 BiteBrew. All rights reserved.</span>
          <span>Crafted with ☕ in Kathmandu, Nepal</span>
        </div>
      </footer>
    </div>
  );
}

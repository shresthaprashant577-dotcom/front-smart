import { Link } from "react-router-dom";
import "./Landingpage.css";

export default function LandingPage() {
  return (
    <div className="page">

      {/* Navbar */}
      <nav className="nav">
        <div className="logo">BiteBrew</div>
        <div className="nav-links">
          <span>Menu</span>
          <span>About</span>
          <span>Locations</span>

          {/* Login Button */}
          <Link to="/login">
            <button>Login</button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Brewed Smarter,<br /> Served Better
          </h1>
          <p>
            A modern café experience where taste meets simplicity.
          </p>

          <div className="hero-actions">
            <Link to="/register">
              <button className="primary">Get Started</button>
            </Link>

            <Link to="/login">
              <button className="secondary">Sign In</button>
            </Link>
          </div>
        </div>

        <div className="hero-img">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
            alt="Coffee cup"
          />
        </div>
      </section>

      {/* Dark Section */}
      <section className="dark-section">
        <div className="dark-content">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            alt="Coffee beans"
          />
          <div>
            <h2>Crafted Just For You</h2>
            <p>
              Thoughtfully brewed coffee made to elevate every moment.
            </p>
            <button className="secondary light">View Menu</button>
          </div>
        </div>
      </section>

      {/* Split Section */}
      <section className="split">
        <div className="split-text">
          <h2>Made With Care</h2>
          <p>
            Every cup reflects our passion for quality and calm café culture.
          </p>
          <button className="secondary">Learn More</button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0"
          alt="Cafe interior"
        />
      </section>

      {/* Image Grid */}
      <section className="gallery">
        <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93" />
        <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" />
        <img src="https://images.unsplash.com/photo-1512568400610-62da28bc8a13" />
        <img src="https://images.unsplash.com/photo-1521305916504-4a1121188589" />
      </section>

      {/* Locations */}
      <section className="locations">
        <h2>Locations</h2>
        <div className="location-grid">
          <div>
            <h4>Central Brew</h4>
            <p>Kathmandu, Nepal</p>
          </div>
          <div>
            <h4>City Roast</h4>
            <p>Lalitpur, Nepal</p>
          </div>
          <div>
            <h4>Hill View</h4>
            <p>Bhaktapur, Nepal</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>BiteBrew</h3>
        <p>Brewed Smarter, Served Better</p>
        <small>© 2026 BiteBrew</small>
      </footer>

    </div>
  );
}
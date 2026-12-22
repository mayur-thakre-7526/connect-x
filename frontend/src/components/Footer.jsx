import { Link } from "react-router";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Footer Main Content */}
        <div className="footer-main">
          {/* Brand Information */}
          <div className="footer-brand-area">
            <Link to="/" className="footer-brand" aria-label="Connect-X Home">
              <img
                src="/branding/logo-light.svg"
                alt=""
                width="750"
                height="112"
              />
            </Link>

            <p>
              A place for student builders to find teams, discover projects, and
              create something meaningful together.
            </p>
          </div>

          {/* Footer Navigation */}
          <nav className="footer-navigation" aria-label="Footer navigation">
            <div className="footer-column">
              <h2>Explore</h2>

              <Link to="/discover">Discover Teams</Link>

              <a href="/#how-it-works">How It Works</a>
            </div>

            <div className="footer-column">
              <h2>Get Started</h2>

              <Link to="/register">Create Account</Link>

              <Link to="/login">Log In</Link>
            </div>
          </nav>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {currentYear} Connect-X</p>

          <p>Built for students who build.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

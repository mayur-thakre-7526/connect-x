import { Link } from "react-router";
import "./Hero.css";
import HeroProjectPreview from "./HeroProjectPreview";

function Hero() {
  return (
    <section className="home-hero" aria-labelledby="hero-heading">
      <div className="container hero-layout">
        {/* Hero Content */}
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            BUILT FOR STUDENTS WHO BUILD
          </p>

          <h1 id="hero-heading">
            Good ideas need <span>great teammates.</span>
          </h1>

          <p className="hero-description">
            Find student-led projects, discover where your skills fit, and
            connect with people who are ready to build something meaningful
            together.
          </p>

          {/* Primary Actions */}
          <div className="hero-actions">
            <Link to="/discover" className="hero-button hero-button-primary">
              Explore Teams
              <span aria-hidden="true">↗</span>
            </Link>

            <Link to="/register" className="hero-button hero-button-secondary">
              Get Started
            </Link>
          </div>

          {/* Product Value */}
          <p className="hero-bottom-text">
            Discover projects. Find your team. Build together.
          </p>
        </div>

        {/* New Premium Project Preview */}
        <HeroProjectPreview />
      </div>
    </section>
  );
}

export default Hero;

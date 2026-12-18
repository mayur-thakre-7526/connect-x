import { Link } from "react-router";
import "./Hero.css";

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

        {/* Illustrative Product Preview */}
        <div className="hero-showcase">
          <div className="showcase-header">
            <span className="showcase-label">INSIDE CONNECT-X</span>

            <span className="showcase-preview-label">Sample project</span>
          </div>

          <div className="project-preview-card">
            {/* Project Heading */}
            <div className="project-preview-heading">
              <div className="project-preview-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <circle
                    cx="12"
                    cy="13"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="36"
                    cy="13"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="24"
                    cy="35"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M16 17L21 30M32 17L27 30M17 13H31"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div>
                <p className="project-category">Student Project</p>

                <h2>Campus Companion</h2>
              </div>
            </div>

            {/* Project Description */}
            <p className="project-preview-description">
              One place for students to explore campus events, discover clubs,
              and stay connected with their college community.
            </p>

            {/* Project Skills */}
            <div
              className="project-preview-skills"
              aria-label="Project technologies"
            >
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            {/* Project Status */}
            <div className="project-preview-footer">
              <div className="project-status">
                <span className="project-status-dot" aria-hidden="true" />
                Recruiting
              </div>

              <p>Looking for frontend & UI teammates</p>
            </div>
          </div>

          {/* How Connect-X Works */}
          <div className="showcase-steps">
            <span>
              <strong>01</strong> Discover
            </span>
            <span>
              <strong>02</strong> Connect
            </span>
            <span>
              <strong>03</strong> Build
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

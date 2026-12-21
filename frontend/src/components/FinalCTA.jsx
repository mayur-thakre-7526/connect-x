import { Link } from "react-router";
import "./FinalCTA.css";

function FinalCTA() {
  return (
    <section className="final-cta-section" aria-labelledby="final-cta-heading">
      <div className="container">
        <div className="final-cta-panel">
          {/* Section Content */}
          <div className="final-cta-content">
            <p className="final-cta-eyebrow">YOUR NEXT PROJECT STARTS HERE</p>

            <h2 id="final-cta-heading">
              Don't build your next
              <br />
              idea <span>alone.</span>
            </h2>

            <p className="final-cta-description">
              Great ideas deserve great teammates. Discover students who share
              your interests and start building something meaningful together.
            </p>

            {/* Call to Action */}
            <div className="final-cta-actions">
              <Link
                to="/register"
                className="final-cta-button final-cta-primary"
              >
                Get Started
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                to="/discover"
                className="final-cta-button final-cta-secondary"
              >
                Explore Teams
              </Link>
            </div>
          </div>

          {/* Supporting Visual Detail */}
          <div className="final-cta-bottom" aria-hidden="true">
            <span>01 / DISCOVER</span>
            <span>02 / CONNECT</span>
            <span>03 / BUILD</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTA;

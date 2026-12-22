import { useState } from "react";
import { Link } from "react-router";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Find the right team",
    description:
      "Explore student projects, check required skills, and discover teams that are actively recruiting.",
  },
  {
    number: "02",
    title: "Introduce yourself",
    description:
      "Send a join request with a short introduction explaining how you can contribute.",
  },
  {
    number: "03",
    title: "Start building together",
    description:
      "Once the team leader accepts your request, you become a member of the team.",
  },
];

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how-it-works"
      className="workflow-section"
      aria-labelledby="workflow-heading"
    >
      <div className="container workflow-layout">
        {/* Section Introduction and Steps */}
        <div className="workflow-content">
          <p className="workflow-eyebrow">THE CONNECT-X EXPERIENCE</p>

          <h2 id="workflow-heading">
            The right team.
            <br />
            <span>Three simple steps.</span>
          </h2>

          <p className="workflow-intro">
            Discover projects that match your interests, introduce yourself, and
            become part of a team that's building something meaningful.
          </p>

          {/* Interactive Steps */}
          <div
            className="workflow-steps"
            aria-label="Explore the joining process"
          >
            {steps.map((step, index) => (
              <button
                key={step.number}
                type="button"
                className={`workflow-step ${
                  activeStep === index ? "workflow-step-active" : ""
                }`}
                aria-pressed={activeStep === index}
                aria-controls="workflow-preview"
                onClick={() => setActiveStep(index)}
              >
                <span className="workflow-step-number">{step.number}</span>

                <span className="workflow-step-text">
                  <strong>{step.title}</strong>
                  <span>{step.description}</span>
                </span>

                <span className="workflow-step-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            ))}
          </div>

          <Link to="/discover" className="workflow-link">
            Explore Teams
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Illustrative Interface */}
        <div className="workflow-console">
          <div className="workflow-console-header">
            <div className="workflow-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <span>CONNECT-X / WALKTHROUGH</span>

            <span className="workflow-counter">0{activeStep + 1} / 03</span>
          </div>

          <div
            id="workflow-preview"
            className="workflow-screen"
            aria-live="polite"
            aria-atomic="true"
          >
            {/* Step 1: Discover */}
            {activeStep === 0 && (
              <div className="workflow-demo-card">
                <div className="workflow-demo-top">
                  <span>TEAM DISCOVERY</span>
                  <span className="workflow-demo-label">Sample</span>
                </div>

                <p className="workflow-demo-caption">RECRUITING PROJECT</p>

                <h3>Campus Companion</h3>

                <p>
                  A student project focused on improving the campus experience.
                </p>

                <div className="workflow-demo-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>

                <div className="workflow-demo-footer">
                  <span className="workflow-demo-status">Recruiting</span>
                  <span>Looking for teammates</span>
                </div>
              </div>
            )}

            {/* Step 2: Send Request */}
            {activeStep === 1 && (
              <div className="workflow-demo-card">
                <div className="workflow-demo-top">
                  <span>JOIN REQUEST</span>
                  <span className="workflow-demo-label">Sample</span>
                </div>

                <p className="workflow-demo-caption">APPLYING TO</p>

                <h3>Campus Companion</h3>

                <div className="workflow-demo-message">
                  <span>YOUR INTRODUCTION</span>
                  <p>
                    Hi! I work with React and would love to contribute to your
                    project's frontend.
                  </p>
                </div>

                <div className="workflow-demo-footer">
                  <span className="workflow-demo-status workflow-pending">
                    Pending review
                  </span>
                  <span>Awaiting leader's decision</span>
                </div>
              </div>
            )}

            {/* Step 3: Accepted Request */}
            {activeStep === 2 && (
              <div className="workflow-demo-card">
                <div className="workflow-demo-top">
                  <span>APPLICATION STATUS</span>
                  <span className="workflow-demo-label">Sample</span>
                </div>

                <div className="workflow-success-icon" aria-hidden="true">
                  ✓
                </div>

                <h3>You're on the team!</h3>

                <p>
                  Your join request for Campus Companion has been accepted by
                  the team leader.
                </p>

                <div className="workflow-demo-footer">
                  <span className="workflow-demo-status">Accepted</span>
                  <span>Team member</span>
                </div>
              </div>
            )}
          </div>

          <div className="workflow-console-footer">
            <span>DISCOVER / CONNECT / BUILD</span>
            <span>INTERACTIVE DEMO</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

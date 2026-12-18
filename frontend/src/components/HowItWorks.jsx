import { Link } from "react-router";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Discover a project",
    description:
      "Explore student-led projects, check the required skills, and find teams working on ideas that interest you.",
    detail: "Explore projects and skills",
  },
  {
    number: "02",
    title: "Request to join",
    description:
      "Found a team you like? Send a join request with a short introduction. The team leader reviews your application.",
    detail: "Apply to a recruiting team",
  },
  {
    number: "03",
    title: "Build together",
    description:
      "Once accepted, become part of the team and start turning your shared idea into a real project.",
    detail: "Turn ideas into projects",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="how-section"
      aria-labelledby="how-heading"
    >
      <div className="container how-layout">
        {/* Section Introduction */}
        <div className="how-intro">
          <p className="how-eyebrow">HOW CONNECT-X WORKS</p>

          <h2 id="how-heading">
            From idea
            <br />
            to <span>team.</span>
          </h2>

          <p className="how-description">
            Building something meaningful starts with finding the right people.
            Connect-X makes that journey simpler.
          </p>

          <Link to="/discover" className="how-link">
            Explore available teams
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Student Journey */}
        <ol className="how-steps">
          {steps.map((step) => (
            <li className="how-step" key={step.number}>
              <span className="how-step-number">{step.number}</span>

              <div className="how-step-content">
                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <span className="how-step-detail">{step.detail}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;

import { Link } from "react-router";
import "./FindYourPath.css";

function FindYourPath() {
  return (
    <section className="path-section" aria-labelledby="path-heading">
      <div className="container">
        {/* Section Heading */}
        <div className="path-heading">
          <p className="path-eyebrow">FIND YOUR PATH</p>

          <h2 id="path-heading">Your next project starts here.</h2>

          <p>
            Whether you're bringing an idea to life or looking for something to
            contribute to, Connect-X helps you find your place.
          </p>
        </div>

        {/* Two Student Journeys */}
        <div className="path-grid">
          {/* Team Creator */}
          <article className="path-card path-card-dark">
            <div className="path-card-top">
              <span>01 / LEAD A PROJECT</span>
              <span aria-hidden="true">↗</span>
            </div>

            <div className="path-card-content">
              <p className="path-card-label">FOR PROJECT CREATORS</p>

              <h3>
                Have an idea?
                <br />
                Find your people.
              </h3>

              <p>
                Create your team, share what you're building, and find students
                with the skills to bring your project to life.
              </p>
            </div>

            <Link to="/register" className="path-card-link">
              Start a Team
              <span aria-hidden="true">↗</span>
            </Link>
          </article>

          {/* Team Seeker */}
          <article className="path-card path-card-light">
            <div className="path-card-top">
              <span>02 / JOIN A PROJECT</span>
              <span aria-hidden="true">↗</span>
            </div>

            <div className="path-card-content">
              <p className="path-card-label">FOR STUDENT BUILDERS</p>

              <h3>
                Have the skills?
                <br />
                Find your next project.
              </h3>

              <p>
                Explore student-led projects, discover teams looking for your
                skills, and request to join something meaningful.
              </p>
            </div>

            <Link to="/discover" className="path-card-link">
              Discover Teams
              <span aria-hidden="true">↗</span>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

export default FindYourPath;

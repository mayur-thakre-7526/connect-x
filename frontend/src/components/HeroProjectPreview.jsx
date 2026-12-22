import "./HeroProjectPreview.css";

const skills = ["React", "Node.js", "MongoDB"];

function HeroProjectPreview() {
  return (
    <div className="hero-project-preview">
      {/* Illustrative project — not live data */}
      <article
        className="preview-panel"
        aria-label="Illustrative Connect-X project"
      >
        {/* Preview Header */}
        <div className="preview-top">
          <span className="preview-overline">PROJECT SPOTLIGHT / 01</span>

          <span className="preview-demo">Sample project</span>
        </div>

        {/* Project Identity */}
        <div className="preview-heading">
          <div className="preview-symbol">
            <img src="/branding/icon.svg" alt="" width="38" height="38" />
          </div>

          <div className="preview-title-group">
            <p>STUDENT PROJECT</p>
            <h2>Campus Companion</h2>
          </div>
        </div>

        {/* Project Description */}
        <p className="preview-description">
          One place for students to discover campus events, explore clubs, and
          stay connected with their college community.
        </p>

        {/* Technology Stack */}
        <div
          className="preview-skills"
          aria-label="Example project technologies"
        >
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>

        {/* Recruitment Information */}
        <div className="preview-recruitment">
          <span className="preview-status">
            <span className="preview-status-dot" aria-hidden="true" />
            Recruiting
          </span>

          <p>Seeking frontend & UI teammates</p>
        </div>

        {/* Student Journey */}
        <div className="preview-journey">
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
      </article>
    </div>
  );
}

export default HeroProjectPreview;

import { Link } from "react-router";

function Home() {
  return (
    <main className="foundation-preview">
      <div className="container">
        <p className="eyebrow">STUDENT COLLABORATION, REIMAGINED</p>

        <h1>
          Great projects start
          <br />
          with the <span>right people.</span>
        </h1>

        <p className="foundation-description">
          Discover ambitious student projects, connect with talented teammates,
          and turn your ideas into something real.
        </p>

        <Link to="/discover" className="home-cta">
          Explore Teams
          <span aria-hidden="true">↗</span>
        </Link>

        <p className="preview-note">
          Connect-X homepage is currently under development.
        </p>
      </div>
    </main>
  );
}

export default Home;

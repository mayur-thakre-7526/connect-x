import { Link } from "react-router";

function PlaceholderPage({ title, description }) {
  return (
    <main className="placeholder-page">
      <div className="container">
        <p className="eyebrow">CONNECT-X</p>

        <h1>{title}</h1>

        <p>{description || "This section is currently under development."}</p>

        <Link to="/" className="home-cta">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default PlaceholderPage;

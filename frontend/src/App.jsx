import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PlaceholderPage from "./pages/PlaceholderPage";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/discover"
          element={<PlaceholderPage title="Discover Teams" />}
        />

        <Route
          path="/how-it-works"
          element={<PlaceholderPage title="How Connect-X Works" />}
        />

        <Route path="/login" element={<PlaceholderPage title="Log In" />} />

        <Route
          path="/register"
          element={<PlaceholderPage title="Join Connect-X" />}
        />

        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Page Not Found"
              description="The page you're looking for doesn't exist."
            />
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;

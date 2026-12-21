import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import FindYourPath from "../components/FindYourPath";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* How Connect-X Works */}
      <HowItWorks />

      {/* Find Your Path */}
      <FindYourPath />
    </main>
  );
}

export default Home;

import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import FindYourPath from "../components/FindYourPath";
import FinalCTA from "../components/FinalCTA";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* How Connect-X Works */}
      <HowItWorks />

      {/* Find Your Path */}
      <FindYourPath />

      {/* Final Call to Action */}
      <FinalCTA />
    </main>
  );
}

export default Home;

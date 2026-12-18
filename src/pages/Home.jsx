import Hero from "../components/Hero.jsx";
import Stats from "../components/Stats.jsx";
import Solutions from "../components/Solutions.jsx";
import WhyTechlinx from "../components/WhyTechlinx.jsx";
import Outcomes from "../components/Outcomes.jsx";
import CTA from "../components/CTA.jsx";

export default function Home({ onContact }) {
  return (
    <>
      <Hero onContact={onContact} />
      <Stats />
      <Solutions />
      <CTA onContact={onContact} />
      <WhyTechlinx />
      <Outcomes />

    </>
  );
}

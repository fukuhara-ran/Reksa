import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Stack from "./components/Stack";
import Timeline from "./components/Timeline";
import Work from "./components/Work";
import About from "./components/About";
import Stats from "./components/Stats";
import Cta from "./components/Cta";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <Stack />
      <Timeline />
      <Work />
      <About />
      <Stats />
      <Cta />
      <Footer />
    </div>
  );
}

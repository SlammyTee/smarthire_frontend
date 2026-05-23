
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Jobs from "./components/Jobs";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
export default function Home() {
  return (
    <>
      <Navbar/>
      <Hero />
      <Features />
      <HowItWorks />
      <Jobs />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Stats from "../components/Stats";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import WhatsappButton from "../components/WhatsappButton";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import LuxuryBanner from "../components/LuxuryBanner";
import Instagram from "../components/Instagram";

export default function Home() {
  return (
   <>
  <Navbar />
  <Hero />
  <LuxuryBanner />
  <Stats />
  <About />
  <Services />
  <WhyChooseUs />
  <Testimonials />
  <Gallery />
  <Instagram />
  <Contact />
  <Footer />
  <WhatsappButton />
</>
  );
}
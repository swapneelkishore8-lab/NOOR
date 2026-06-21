import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Transformations from "@/components/sections/Transformations";
import About from "@/components/sections/About";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import WhyChooseMe from "@/components/sections/WhyChooseMe";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <Transformations />
      <About />
      <Pricing />
      <Testimonials />
      <WhyChooseMe />
      <Contact />
    </>
  );
}

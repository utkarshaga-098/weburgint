import Navbar from "@/components/Navbar";
import AnimatedShaderHero from "@/components/animated-shader-hero";
import Showreel from '@/components/Showreel';
import ShowReel2 from "@/components/ShowReel2";
import CardCarousel from '@/components/CardCarousel';
import SplineShowcase from '@/components/SplineShowcase';
import Metrics from "@/components/Metrics";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <AnimatedShaderHero
        headline={{
          line1: "We Build High-Converting",
          line2: "Websites For Businesses",
        }}
        subtitle="Premium websites, web applications and digital experiences"
      />
      <Showreel />
      <ShowReel2 />
      <CardCarousel />
      <SplineShowcase />
      <Metrics />
      <Services />
      <Projects />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
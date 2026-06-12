import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ForPrivateClients from "@/components/ForPrivateClients";
import ForInvestors from "@/components/ForInvestors";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Navbar />
      <Hero />
      <Services />
      <ForPrivateClients />
      <ForInvestors />
      <About />
      <Projects />
      <Process />
      <Stats />
      <Testimonials />
      <CTASection />
      <Contact />
      <Footer />
    </main>
  );
}

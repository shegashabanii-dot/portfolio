import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/MarqueeBanner";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import AIServices from "@/components/AIServices";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <MarqueeBanner />
        <About />
        <div className="hr" style={{ margin: "0 40px" }} />
        <Services />
        <div className="hr" style={{ margin: "0 40px" }} />
        <Work />
        <MarqueeBanner />
        <Process />
        <div className="hr" style={{ margin: "0 40px" }} />
        <AIServices />
        <div className="hr" style={{ margin: "0 40px" }} />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

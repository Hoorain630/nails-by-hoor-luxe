import AmbientBackground from "@/components/AmbientBackground";
import Navbar from "@/components/Navbar";
import CinematicHero from "@/components/CinematicHero";
import Collections from "@/components/Collections";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Pricing from "@/components/Pricing";
import OrderTimeline from "@/components/OrderTimeline";
import Sizing from "@/components/Sizing";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main>
        <CinematicHero />
        <Collections />
        <Gallery />
        <About />
        <Pricing />
        <OrderTimeline />
        <Sizing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

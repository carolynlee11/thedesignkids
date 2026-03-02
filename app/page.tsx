import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutBlock from "@/components/AboutBlock";
import WorkedWith from "@/components/WorkedWith";
import FeaturedProjects from "@/components/FeaturedProjects";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />

      <AboutBlock />
      <WorkedWith />
      <FeaturedProjects />

      <Footer />
    </main>
  );
}

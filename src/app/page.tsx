import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Presentation from "@/components/Presentation";
import Musique from "@/components/Musique";
import Soins from "@/components/Soins";
import Kits from "@/components/Kits";
import Podcasts from "@/components/Podcasts";
import Contact from "@/components/Contact";
import Ethique from "@/components/Ethique";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Presentation />
      <Musique />
      <Soins />
      <Kits />
      <Podcasts />
      <Contact />
      <Ethique />
      <Footer />
    </main>
  );
}

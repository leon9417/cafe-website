import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Hours from "./components/Hours";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Gallery />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

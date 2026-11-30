import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Groups from "@/components/Groups";
import Nutrition from "@/components/Nutrition";
import Activities from "@/components/Activities";
import Gallery from "@/components/Gallery";
import Documents from "@/components/Documents";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Activities />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
    </MotionProvider>
  );
}

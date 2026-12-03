import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Capabilities from '@/components/Capabilities';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BottomDarkSection from '@/components/BottomDarkSection';

export default function Home() {
  return (
    <main className="min-h-full bg-[#f8f9fc] text-[#0f172a] overflow-x-hidden">
      <Nav />
      <Hero />
      <Projects />
      <Experience />
      <Capabilities />
      <About />
      <BottomDarkSection>
        <Contact />
        <Footer />
      </BottomDarkSection>
    </main>
  );
}

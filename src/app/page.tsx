import { navLinks, profile } from '@/data/profile';
import CursorGlow from '@/components/layout/CursorGlow';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import ScrollProgress from '@/components/layout/ScrollProgress';
import About from '@/components/sections/About';
import CaseStudies from '@/components/sections/CaseStudies';
import Contact from '@/components/sections/Contact';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/Hero';
import Journey from '@/components/sections/Journey';
import PmDocuments from '@/components/sections/PmDocuments';
import PmProcess from '@/components/sections/PmProcess';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Stats from '@/components/sections/Stats';

/**
 * The whole one-page site, section by section.
 * Order follows the navbar; Journey and Projects have no nav link but stay on the page.
 * The AI Focus panel lives inside <About />.
 */
export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navbar brand={profile.fullName} links={navLinks} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Experience />
        <PmProcess />
        <CaseStudies />
        <PmDocuments />
        <Skills />
        <Journey />
        <Projects />
        <Contact />
      </main>
      <Footer name={profile.fullName} location={profile.location} />
    </>
  );
}

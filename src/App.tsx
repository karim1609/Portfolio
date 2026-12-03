import { MotionConfig } from 'framer-motion';
import { SkipLink } from '@/components/ui/SkipLink';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { Navigation } from '@/components/navigation/Navigation';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { Experience } from '@/components/experience/Experience';
import { Projects } from '@/components/projects/Projects';
import { Skills } from '@/components/skills/Skills';
import { Education } from '@/components/education/Education';
import { Contact } from '@/components/contact/Contact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <ScrollProgress />
      <SmoothScroll />
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

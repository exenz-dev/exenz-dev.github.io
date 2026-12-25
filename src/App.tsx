import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { useLanguage } from './context/LanguageContext';
import { InteractiveBackground } from './components/InteractiveBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-architectural-grid relative min-h-screen">
        {/* Reactive interactive monochrome lattice canvas */}
        <InteractiveBackground />

        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-foreground)]"
        >
          {t({ es: 'Saltar al contenido principal', en: 'Skip to main content' })}
        </a>

        {/* Subtle scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        />

        <div className="relative z-10">
          <Navbar />

          <main
            id="main-content"
            className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
          >
            <Hero />
            <About />
            <Projects />
            <TechStack />
            <Education />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

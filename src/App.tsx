import { AppProvider } from '@/context/AppContext';
import AnimatedBackground from '@/components/AnimatedBackground';
import { CustomCursor, ScrollProgress } from '@/components/effects';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <AppProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-ink-50 text-ink-700 transition-colors duration-500 dark:bg-ink-950 dark:text-ink-300">
        <CustomCursor />
        <ScrollProgress />
        <AnimatedBackground />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;

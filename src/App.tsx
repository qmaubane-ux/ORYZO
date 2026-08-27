import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import CustomCursor from '@/components/CustomCursor';
import Hero from '@/components/Hero';
import CinematicImage from '@/components/CinematicImage';
import Statement from '@/components/Statement';
import SelectedWork from '@/components/SelectedWork';
import HorizontalTypography from '@/components/HorizontalTypography';
import Experimental from '@/components/Experimental';
import Philosophy from '@/components/Philosophy';
import Services from '@/components/Services';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import { useGsapRegister, ScrollTrigger } from '@/lib/gsap';

function App() {
  useGsapRegister();

  // Refresh ScrollTrigger after mount + on font load
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 300);

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    window.addEventListener('load', refresh);
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <div className="relative bg-ink-950 text-bone-100 antialiased">
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <CinematicImage />
        <Statement />
        <SelectedWork />
        <HorizontalTypography />
        <Experimental />
        <Philosophy />
        <Services />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;

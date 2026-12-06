import React, { Suspense, useCallback, useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

const SplineBackground = React.lazy(() => import('./components/SplineExperience'));

function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [isLandingLoading, setIsLandingLoading] = useState(true);
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setIsLandingLoading(false);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Defer heavy Spline 3D runtime until landing animation settles or user scrolls
  useEffect(() => {
    if (isMobile || isLandingLoading || shouldLoadSpline) return undefined;

    const enableSpline = () => setShouldLoadSpline(true);

    const onScroll = () => {
      if (window.scrollY > 40) {
        enableSpline();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    let idleId;
    let timeoutId;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(enableSpline, { timeout: 1400 });
    } else {
      timeoutId = window.setTimeout(enableSpline, 900);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [isMobile, isLandingLoading, shouldLoadSpline]);

  return (
    <div className="min-h-screen bg-background text-text font-sans selection:bg-accent selection:text-white relative transition-colors duration-300">
      <PageLoader isVisible={isLandingLoading} onComplete={handleLoaderComplete} />

      {/* Global Flares - sits above Spline but below content */}
      <div className="global-flares" aria-hidden="true" />
      {/* Fixed 3D Spline background — deferred past initial Hero paint */}
      {!isMobile && shouldLoadSpline && (
        <Suspense fallback={null}>
          <SplineBackground />
        </Suspense>
      )}

      {/* Disable custom cursor on mobile for better performance and UX */}
      {!isMobile && <CustomCursor />}
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero isReady={!isLandingLoading} />
        
        {/* Blur transition over the seam between Hero and About */}
        <div 
          className="w-full h-[16vh] pointer-events-none relative z-20"
          style={{ 
            marginTop: '-8vh',
            marginBottom: '-8vh',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            maskImage: 'linear-gradient(to bottom, transparent, black 50%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 50%, transparent)'
          }} 
        />
        
        <About />
        <Skills />
        <Projects />
        <Education />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;

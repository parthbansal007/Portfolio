import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const MAX_WAIT_MS = 1000;
const MIN_DISPLAY_MS = 500;

const PageLoader = ({ isVisible, onComplete }) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return undefined;

    if (shouldReduceMotion || import.meta.env.MODE === 'test') {
      onComplete();
      return undefined;
    }

    let cancelled = false;
    const startTime = performance.now();

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      window.setTimeout(() => {
        if (!cancelled) onComplete();
      }, remaining);
    };

    const preloadHeroImage = new Promise((resolve) => {
      const img = new Image();
      img.src = '/portrait-cutout.png';
      if (img.complete) {
        resolve();
        return;
      }
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(resolve);
        } else {
          resolve();
        }
      };
      img.onerror = resolve;
    });

    const waitFonts = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

    const maxTimeout = new Promise((resolve) => {
      window.setTimeout(resolve, MAX_WAIT_MS);
    });

    Promise.race([Promise.all([preloadHeroImage, waitFonts]), maxTimeout]).then(finish);

    return () => {
      cancelled = true;
    };
  }, [isVisible, onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="landing-curtain"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: -16,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <span className="text-3xl sm:text-4xl font-display font-bold tracking-wider text-text">
              PARTH<span className="text-accent">.</span>
            </span>
            <div className="w-36 h-[2px] bg-border overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-gradient-to-r from-primary via-accent to-rose-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;

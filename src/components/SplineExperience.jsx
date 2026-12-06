import { Suspense, useState, useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const SCENE_URL =
  'https://prod.spline.design/tjTGGB6xsd7fanss/scene.splinecode';

const SplineBackground = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  const splineAppRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  
  // Fade in the Spline background as the user scrolls past the Hero section
  const { scrollY } = useScroll();
  const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
  // Start fading in at 60% scroll, fully visible exactly when Hero is out of view (100% scroll)
  const bgOpacity = useTransform(scrollY, [windowHeight * 0.6, windowHeight * 1.0], [0, 1]);

  // Performance optimization: Pause rendering loop when tab is in background or reduced motion is requested
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        splineAppRef.current?.stop?.();
      } else if (!shouldReduceMotion) {
        splineAppRef.current?.play?.();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      try {
        splineAppRef.current?.stop?.();
        splineAppRef.current?.dispose?.();
      } catch {
        // safely ignore
      }
    };
  }, [shouldReduceMotion]);

  // Allow pointer events (cursor movement) to reach Spline canvas
  // but prevent it from capturing scroll events
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const preventScroll = (e) => {
      // Prevent Spline from consuming scroll events
      // so the page scrolls normally
      e.stopPropagation();
    };

    // Block wheel events at the container level so Spline
    // can't intercept them, but pointer/mouse move events pass through
    container.addEventListener('wheel', preventScroll, { passive: false, capture: true });
    container.addEventListener('touchmove', preventScroll, { passive: false, capture: true });

    // Forward global pointer movements to the canvas throttled via requestAnimationFrame (runs at display refresh rate)
    let rafId = null;
    let latestEvent = null;

    const dispatchToCanvas = () => {
      rafId = null;
      if (!latestEvent) return;
      const canvas = container.querySelector('canvas');
      if (canvas && latestEvent.target !== canvas) {
        const rect = canvas.getBoundingClientRect();
        const offsetX = latestEvent.clientX - rect.left;
        const offsetY = latestEvent.clientY - rect.top;

        const clonePointer = new PointerEvent(latestEvent.type, {
          bubbles: false,
          cancelable: false,
          clientX: latestEvent.clientX,
          clientY: latestEvent.clientY,
          pointerId: latestEvent.pointerId || 1,
          pointerType: latestEvent.pointerType || 'mouse',
          isPrimary: true,
        });

        Object.defineProperties(clonePointer, {
          offsetX: { get: () => offsetX },
          offsetY: { get: () => offsetY },
          layerX: { get: () => offsetX },
          layerY: { get: () => offsetY },
          pageX: { get: () => latestEvent.pageX },
          pageY: { get: () => latestEvent.pageY },
          x: { get: () => latestEvent.clientX },
          y: { get: () => latestEvent.clientY },
        });

        canvas.dispatchEvent(clonePointer);
      }
    };

    const handleGlobalPointerMove = (e) => {
      latestEvent = e;
      if (!rafId) {
        rafId = requestAnimationFrame(dispatchToCanvas);
      }
    };

    // Prevent Spline from thinking the mouse left the canvas when it hovers over a card
    const blockPointerLeave = (e) => {
      if (e.target && e.target.tagName && e.target.tagName.toLowerCase() === 'canvas') {
        e.stopImmediatePropagation();
      }
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { capture: true });
    
    // Attach to container to catch events targeting the canvas during capture phase
    container.addEventListener('pointerleave', blockPointerLeave, { capture: true });
    container.addEventListener('pointerout', blockPointerLeave, { capture: true });
    container.addEventListener('mouseleave', blockPointerLeave, { capture: true });
    container.addEventListener('mouseout', blockPointerLeave, { capture: true });

    // Observer to remove any watermark DOM nodes dynamically injected by Spline runtime
    const removeWatermark = () => {
      if (!container) return;
      const elements = container.querySelectorAll(
        'a[href*="spline.design"], #spline-watermark, [class*="watermark"], [id*="watermark"], [class*="spline-logo"], [id*="spline-logo"]'
      );
      elements.forEach((el) => {
        el.style.display = 'none';
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        try {
          el.remove();
        } catch {
          // ignore if cannot remove
        }
      });
    };

    removeWatermark();
    const observer = new MutationObserver(() => {
      removeWatermark();
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('wheel', preventScroll, { capture: true });
      container.removeEventListener('touchmove', preventScroll, { capture: true });
      window.removeEventListener('pointermove', handleGlobalPointerMove, { capture: true });
      container.removeEventListener('pointerleave', blockPointerLeave, { capture: true });
      container.removeEventListener('pointerout', blockPointerLeave, { capture: true });
      container.removeEventListener('mouseleave', blockPointerLeave, { capture: true });
      container.removeEventListener('mouseout', blockPointerLeave, { capture: true });
    };
  }, [isLoaded]);

  return (
    <motion.div className="spline-bg-fixed" ref={containerRef} style={{ opacity: bgOpacity }}>
      {/* 
        NOTE: Officially removing the "Built with Spline" logo requires a Spline paid plan.
        We implement a dual safeguard:
        1. Targeted CSS and MutationObserver to remove any DOM-based watermark nodes.
        2. Canvas-level overflow clipping (with a 70px right/bottom offset) to ensure any logo
           drawn directly into the WebGL canvas is safely clipped without modifying the follow behavior.
      */}
      <div className={`spline-bg-stage ${isLoaded ? 'is-loaded' : ''}`}>
        {!isLoaded && (
          <div className="spline-bg-loader" aria-hidden="true">
            <span />
          </div>
        )}
        <div className="spline-canvas-clipper">
          <div className="spline-canvas-offset">
            <Suspense
              fallback={
                <div className="spline-bg-loader" aria-hidden="true">
                  <span />
                </div>
              }
            >
              <Spline
                scene={SCENE_URL}
                onLoad={(app) => {
                  splineAppRef.current = app;
                  if (shouldReduceMotion) {
                    app?.stop?.();
                  }
                  setIsLoaded(true);
                }}
              />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="spline-bg-vignette" />
    </motion.div>
  );
};

export default SplineBackground;

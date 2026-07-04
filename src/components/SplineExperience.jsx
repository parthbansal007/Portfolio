import { Suspense, useState, useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, useScroll, useTransform } from 'framer-motion';

const SCENE_URL =
  'https://prod.spline.design/tjTGGB6xsd7fanss/scene.splinecode';

const SplineBackground = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  
  // Fade in the Spline background as the user scrolls past the Hero section
  const { scrollY } = useScroll();
  const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
  // Start fading in at 60% scroll, fully visible exactly when Hero is out of view (100% scroll)
  const bgOpacity = useTransform(scrollY, [windowHeight * 0.6, windowHeight * 1.0], [0, 1]);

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

    // Forward global pointer movements to the canvas
    const handleGlobalPointerMove = (e) => {
      const canvas = container.querySelector('canvas');
      if (canvas && e.target !== canvas) {
        // Spline might listen to pointermove or mousemove. Forward both to be safe.
        const clonePointer = new PointerEvent(e.type, {
          bubbles: false,
          cancelable: false,
          clientX: e.clientX,
          clientY: e.clientY,
          movementX: e.movementX,
          movementY: e.movementY,
          screenX: e.screenX,
          screenY: e.screenY,
          pointerId: e.pointerId,
          pointerType: e.pointerType,
          isPrimary: e.isPrimary,
        });
        
        const rect = canvas.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;

        Object.defineProperties(clonePointer, {
          offsetX: { get: () => offsetX },
          offsetY: { get: () => offsetY },
          layerX: { get: () => offsetX },
          layerY: { get: () => offsetY },
          pageX: { get: () => e.pageX },
          pageY: { get: () => e.pageY },
          x: { get: () => e.clientX },
          y: { get: () => e.clientY }
        });

        canvas.dispatchEvent(clonePointer);

        // Also dispatch MouseEvent if it's a mouse
        if (e.pointerType === 'mouse') {
          const cloneMouse = new MouseEvent('mousemove', {
            bubbles: false,
            cancelable: false,
            clientX: e.clientX,
            clientY: e.clientY,
            movementX: e.movementX,
            movementY: e.movementY,
            screenX: e.screenX,
            screenY: e.screenY,
          });
          Object.defineProperties(cloneMouse, {
            offsetX: { get: () => offsetX },
            offsetY: { get: () => offsetY },
            layerX: { get: () => offsetX },
            layerY: { get: () => offsetY },
            pageX: { get: () => e.pageX },
            pageY: { get: () => e.pageY },
            x: { get: () => e.clientX },
            y: { get: () => e.clientY }
          });
          canvas.dispatchEvent(cloneMouse);
        }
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

    return () => {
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
      <div className={`spline-bg-stage ${isLoaded ? 'is-loaded' : ''}`}>
        {!isLoaded && (
          <div className="spline-bg-loader" aria-hidden="true">
            <span />
          </div>
        )}
        <Suspense fallback={null}>
          <Spline scene={SCENE_URL} onLoad={() => setIsLoaded(true)} />
        </Suspense>
      </div>
      <div className="spline-bg-vignette" />
    </motion.div>
  );
};

export default SplineBackground;

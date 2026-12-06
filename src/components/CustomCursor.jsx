import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const CustomCursor = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isHovering, setIsHovering] = useState(false);

  // Raw cursor position values — 0 React re-renders on mouse move
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High performance spring inertia for outer follower ring
  const cursorX = useSpring(mouseX, { stiffness: 450, damping: 28, mass: 0.4 });
  const cursorY = useSpring(mouseY, { stiffness: 450, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = Boolean(
        target.tagName?.toLowerCase() === 'a' ||
        target.tagName?.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.interactive') ||
        target.closest('[role="button"]')
      );
      setIsHovering(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <>
      {/* Outer Follower Ring (with spring inertia) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-screen transform-gpu"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 2.2 : 1,
          backgroundColor: isHovering ? 'rgba(225, 29, 72, 0.14)' : 'transparent',
          borderColor: isHovering ? 'rgba(225, 29, 72, 0.9)' : 'rgba(225, 29, 72, 0.4)',
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
        }}
      />

      {/* Inner Precision Dot (locks directly to cursor position with 0 delay) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] transform-gpu"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 8px rgba(225, 29, 72, 0.8)',
        }}
      />
    </>
  );
};

export default CustomCursor;

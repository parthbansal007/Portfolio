import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [trail, setTrail] = useState([]);
  
  // Inertia springs
  const cursorX = useSpring(0, { stiffness: 300, damping: 25 });
  const cursorY = useSpring(0, { stiffness: 300, damping: 25 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      // Update trail
      setTrail((prev) => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: Date.now() + Math.random() }];
        if (newTrail.length > 15) newTrail.shift();
        return newTrail;
      });
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName?.toLowerCase() === 'a' ||
        e.target.tagName?.toLowerCase() === 'button' ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.closest('.interactive')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    // Trail cleanup interval
    const interval = setInterval(() => {
      setTrail((prev) => {
        if (prev.length > 0) {
          const newTrail = [...prev];
          newTrail.shift();
          return newTrail;
        }
        return prev;
      });
    }, 30);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      clearInterval(interval);
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      scale: 1,
      backgroundColor: 'transparent',
      border: '1px solid rgba(220, 20, 60, 0.4)',
    },
    hover: {
      scale: 2.5,
      backgroundColor: 'rgba(220, 20, 60, 0.1)',
      border: '1px solid rgba(220, 20, 60, 0.8)',
    },
  };

  return (
    <>
      {/* Main Cursor Ring (with inertia) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        variants={variants}
        animate={isHovering ? 'hover' : 'default'}
        transition={{
          scale: { type: 'spring', stiffness: 300, damping: 20 }
        }}
      />
      
      {/* Inner precise dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        transition={{ type: 'tween', duration: 0 }}
        style={{
          boxShadow: '0 0 10px rgba(255,255,255,0.8)',
        }}
      />

      {/* Particle Trail */}
      {trail.map((point) => (
        <motion.div
          key={point.id}
          className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent/60 rounded-full pointer-events-none z-[9998]"
          initial={{ opacity: 0.6, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            x: point.x,
            y: point.y,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;

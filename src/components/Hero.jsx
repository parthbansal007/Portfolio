import { useRef, useEffect } from 'react';
import { TypeAnimation } from 'react-type-animation';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61) % 92}%`,
  size: `${1 + (index % 3)}px`,
  delay: `${-(index % 9) * 1.7}s`,
  duration: `${12 + (index % 7) * 2.2}s`,
}));

const EditorialTitle = ({ className = '', ariaHidden = false }) => (
  <div
    className={`editorial-title ${className}`}
    aria-hidden={ariaHidden || undefined}
  >
    <span className="editorial-word editorial-word-parth">PARTH</span>
    <span className="editorial-word editorial-word-bansal">BANSAL</span>
  </div>
);

const Hero = () => {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const portraitX = useTransform(smoothX, [-1, 1], shouldReduceMotion ? [0, 0] : [-8, 8]);
  const portraitY = useTransform(smoothY, [-1, 1], shouldReduceMotion ? [0, 0] : [-5, 5]);
  const portraitScroll = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['0%', '8%']);
  const titleBackY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ['0%', '0%'] : ['0%', '12%']);
  const glowX = useTransform(smoothX, [-1, 1], ['39%', '55%']);
  const glowY = useTransform(smoothY, [-1, 1], ['34%', '46%']);

  useEffect(() => {
    const handlePointerMove = (event) => {
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [pointerX, pointerY]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="hero-editorial"
    >
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            style={{
              '--particle-left': particle.left,
              '--particle-top': particle.top,
              '--particle-size': particle.size,
              '--particle-delay': particle.delay,
              '--particle-duration': particle.duration,
            }}
          />
        ))}
      </div>

      <motion.div
        className="hero-ambient-glow"
        style={{ left: glowX, top: glowY }}
        aria-hidden="true"
      />

      <div className="hero-kicker">
        <span>
          <TypeAnimation
            sequence={[
              'Software engineer',
              3000,
              'Full-stack developer',
              3000,
              'Creative developer',
              3000,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
            className="inline-block"
          />
        </span>
        <span>Chandigarh | Chennai, India</span>
      </div>

      <motion.div className="hero-type-behind" style={{ y: titleBackY }}>
        <h1 className="sr-only">Parth Bansal — software engineer and creative developer</h1>
        <EditorialTitle ariaHidden />
      </motion.div>

      <motion.div
        className="hero-portrait-stage"
        style={{ x: portraitX, y: portraitY }}
      >
        <motion.div className="hero-portrait-scroll" style={{ y: portraitScroll }}>
          <div className="hero-portrait-aura" aria-hidden="true" />
          <div className="hero-portrait-mask">
            <img
              src="/portrait-cutout.png"
              alt="Parth Bansal"
              className="hero-portrait-image"
              fetchPriority="high"
            />
          </div>
        </motion.div>
      </motion.div>



      <div className="hero-meta">
        <p>
          Engineering digital experiences with editorial restraint,
          cinematic depth, and a little controlled chaos.
        </p>
        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Explore</span>
          <i />
        </div>
      </div>
    </section>
  );
};

export default Hero;

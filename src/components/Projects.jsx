import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { projects } from '../data/projects';

const ProjectCard = React.forwardRef(({ project, onSelect }, ref) => {
  const internalRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const setRefs = (element) => {
    internalRef.current = element;
    if (typeof ref === 'function') {
      ref(element);
    } else if (ref) {
      ref.current = element;
    }
  };

  // High performance spotlight: Updates CSS custom variables directly without triggering React re-renders
  const handleMouseMove = (e) => {
    const card = internalRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(project, internalRef.current);
    }
  };

  return (
    <motion.div
      ref={setRefs}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -7,
              scale: 1.015,
              transition: { type: 'spring', stiffness: 350, damping: 22, mass: 0.5 },
            }
      }
      whileTap={
        shouldReduceMotion
          ? undefined
          : {
              scale: 0.98,
              transition: { type: 'spring', stiffness: 400, damping: 25 },
            }
      }
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onClick={() => onSelect(project, internalRef.current)}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      className="glass-card group overflow-hidden interactive relative cursor-pointer text-left h-full flex flex-col justify-between transform-gpu will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(225,29,72,0.2)]"
    >
      {/* Dynamic Cursor Spotlight Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-30"
        style={{
          background:
            'radial-gradient(550px circle at var(--spotlight-x, -500px) var(--spotlight-y, -500px), rgba(225, 29, 72, 0.16), transparent 45%)',
        }}
      />

      <div className="flex flex-col flex-1">
        <div className="relative h-56 w-full overflow-hidden rounded-t-2xl bg-black/40 shrink-0">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute top-4 right-4 z-20">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-background/85 backdrop-blur-md text-accent border border-border uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between relative z-20">
          <div>
            <h3 className="text-xl md:text-2xl font-display font-bold text-text mb-3 break-words group-hover:text-accent transition-colors leading-snug">
              {project.title}
            </h3>
            <p className="text-text/70 text-sm leading-relaxed mb-6 line-clamp-3">
              {project.shortDescription || project.description}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {(project.techStack || project.tech || []).slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-md bg-surface border border-border text-text/80 font-mono"
                >
                  {tech}
                </span>
              ))}
              {(project.techStack || project.tech || []).length > 4 && (
                <span className="text-xs px-2.5 py-1 rounded-md bg-surface text-accent border border-accent/25 font-mono">
                  +{(project.techStack || project.tech || []).length - 4}
                </span>
              )}
            </div>

            <div className="text-xs font-semibold uppercase tracking-wider text-accent flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-200">
              Learn More &rarr;
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

ProjectCard.displayName = 'ProjectCard';

const categories = ['All', 'Web', 'AI'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRef = useRef(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const handleOpenModal = useCallback((project, element) => {
    triggerRef.current = element || document.activeElement;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    setTimeout(() => {
      triggerRef.current?.focus?.();
    }, 50);
  }, []);

  // Lock body scroll and trap focus while modal is open
  useEffect(() => {
    if (!selectedProject) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus?.();
    }, 100);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseModal();
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, handleCloseModal]);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 interactive ${
                filter === category
                  ? 'bg-accent text-white shadow-[0_0_15px_rgba(225,29,72,0.5)]'
                  : 'bg-surface border border-border text-text/75 hover:border-accent hover:text-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={handleOpenModal} />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail Modal Portaled to Body to prevent any click-through to background cards & enable native scroll */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div
                className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto pointer-events-auto overscroll-contain"
                role="presentation"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    e.stopPropagation();
                    handleCloseModal();
                  }
                }}
              >
                {/* Backdrop Blur Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCloseModal();
                  }}
                  className="fixed inset-0 bg-black/85 backdrop-blur-md pointer-events-auto cursor-pointer"
                  aria-hidden="true"
                />

                {/* Modal Window */}
                <motion.div
                  ref={modalRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-modal-title"
                  onClick={(e) => e.stopPropagation()}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, y: 15 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95, y: 15 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.05 }
                      : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="relative w-full max-w-2xl bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[85vh] flex flex-col my-auto pointer-events-auto transform-gpu"
                >
                  {/* Close Button */}
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCloseModal();
                    }}
                    aria-label="Close modal"
                    className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-surface/90 hover:bg-accent hover:text-white text-text transition-colors duration-200 border border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent interactive cursor-pointer"
                  >
                    <X size={20} />
                  </button>

                  {/* Scrollable Modal Content */}
                  <div className="overflow-y-auto overscroll-contain flex-1 pointer-events-auto">
                    {/* Modal Header Image */}
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black/40 shrink-0">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/30" />
                    </div>

                    {/* Modal Text & Details */}
                    <div className="p-6 sm:p-8 space-y-6">
                      <div>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-accent/15 text-accent border border-accent/25 uppercase tracking-wider inline-block mb-3 font-mono">
                          {selectedProject.category}
                        </span>
                        <h2
                          id="project-modal-title"
                          className="text-2xl sm:text-3xl font-display font-bold text-text break-words"
                        >
                          {selectedProject.title}
                        </h2>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-text/50 mb-2 font-mono">
                          About the Project
                        </h4>
                        <p className="text-text/80 text-sm sm:text-base leading-relaxed break-words">
                          {selectedProject.longDescription || selectedProject.description}
                        </p>
                      </div>

                      {selectedProject.features && selectedProject.features.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 font-mono">
                            Key Features
                          </h4>
                          <ul className="space-y-2 text-sm text-text/80">
                            {selectedProject.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-accent mt-1 shrink-0">&#9656;</span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-text/50 mb-3 font-mono">
                          Technologies & Tools
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(selectedProject.techStack || selectedProject.tech || []).map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-3 py-1.5 rounded-lg bg-background border border-border text-text font-mono"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Links */}
                      <div className="pt-4 border-t border-border flex flex-wrap gap-4 items-center">
                        {selectedProject.githubUrl && (
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface border border-border hover:border-accent text-text font-medium text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent interactive shadow-sm"
                          >
                            <Github size={18} />
                            <span>View on GitHub</span>
                          </a>
                        )}
                        {selectedProject.liveDemoUrl && (
                          <a
                            href={selectedProject.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-primary text-white font-medium text-sm shadow-[0_0_15px_rgba(225,29,72,0.4)] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white interactive"
                          >
                            <ExternalLink size={18} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Projects;

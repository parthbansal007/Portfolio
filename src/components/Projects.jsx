import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Tic-Tac-Toe Game with Unbeatable AI',
    description: 'Designed and implemented a browser-based Tic-Tac-Toe game with an intuitive user interface and smooth gameplay experience. The project focuses on DOM manipulation, state management, and efficient game logic to provide accurate move tracking, winner evaluation, and seamless replay functionality.',
    image: '/tic tac toe image.jpg', 
    category: 'Web',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://play-tic-tac-toe-online.vercel.app/',
    githubUrl: 'https://github.com/parthbansal007/Tic-Tac-Toe-Game',
  },
  {
    id: 2,
    title: 'Health Hub Pro',
    description: 'Built a scalable healthcare management system using modern web technologies, integrating secure user authentication, health record management, appointment and reminder services, and AI-enabled medical guidance. The project demonstrates expertise in full-stack development, API integration, and responsive UI design.',
    image: 'healthhubpro.jpg', 
    category: 'Web',
    tech: ['Node.js', 'Express.js', 'HTML', 'CSS', 'JavaScript', 'React.js'],
    liveUrl: 'https://health-hub-pro-nine.vercel.app/',
    githubUrl: 'https://github.com/parthbansal007/Health-Hub-Pro',
  },
  {
    id: 3,
    title: 'AI Debug Prioritization Agent',
    description: 'Designed an intelligent log analysis tool that uses machine learning to detect, rank, and prioritize critical system errors from large volumes of log data. The application helps streamline debugging by surfacing the most impactful issues for developers and system administrators.',
    image: 'logs.jpg',
    category: 'AI',
    tech: ['Python', 'XGBoost', 'SHAP'],
    githubUrl: 'https://github.com/swordboom/rtl-verification',
  },
];

const ProjectCard = React.forwardRef(({ project }, ref) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const internalRef = useRef(null);
  
  // Combine refs
  const setRefs = (element) => {
    internalRef.current = element;
    if (typeof ref === 'function') {
      ref(element);
    } else if (ref) {
      ref.current = element;
    }
  };

  const handleMouseMove = (e) => {
    if (!internalRef.current) return;
    const rect = internalRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={setRefs}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-card group overflow-hidden interactive relative"
    >
      {/* Spotlight effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100 z-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(220, 20, 60, 0.15), transparent 40%)`,
        }}
      />
      
      <div className="relative h-64 overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex flex-col justify-end p-6">
          <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <a target="_blank" href={project.liveUrl} className="p-3 bg-accent rounded-full hover:bg-primary transition-colors text-white">
              <ExternalLink size={20} />
            </a>
            <a target="_blank" href={project.githubUrl} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors text-white">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="p-6 relative z-30">
        <div className="text-accent text-sm font-bold mb-2 uppercase tracking-wider">{project.category}</div>
        <h3 className="text-2xl font-display font-bold text-white mb-3">{project.title}</h3>
        <p className="text-white/60 mb-6 line-clamp-3">{project.description}</p>
        
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/80">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
});

const categories = ['All', 'Web', 'AI', 'Data'];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 interactive ${
                filter === category
                  ? 'bg-accent text-white shadow-[0_0_15px_rgba(220,20,60,0.5)]'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

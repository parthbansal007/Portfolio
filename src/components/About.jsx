import { motion } from 'framer-motion';
import { Code2, Brain, Rocket, Coffee } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '3+', icon: Code2 },
  { label: 'Technologies', value: '8+', icon: Brain },
  { label: 'Years Coding', value: '2+', icon: Rocket },
  { label: 'Problems Solved', value: '200+', icon: Coffee },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-medium text-white mb-6">
              Journey as a Developer
            </h3>
            <div className="space-y-4 text-white/70 leading-relaxed text-lg">
              <p>
                My journey in software engineering began with a curiosity for how things work on the internet. That curiosity quickly transformed into a passion for building scalable, elegant, and user-centric applications.
              </p>
              <p>
                As a Computer Science Engineer, I specialize in the modern web stack, focusing on React, Node.js, and cloud technologies. I believe that exceptional software is not just about writing code—it's about solving real-world problems with elegant design and robust architecture.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source, or optimizing my workflows to build better products faster.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateX: 5, 
                    rotateY: 5,
                    boxShadow: '0 0 20px rgba(220, 20, 60, 0.2)' 
                  }}
                  className="glass-card p-6 flex flex-col items-center justify-center text-center interactive transform-gpu perspective-1000"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-4">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-3xl font-display font-bold text-white mb-2">{stat.value}</h4>
                  <p className="text-sm text-white/60 font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

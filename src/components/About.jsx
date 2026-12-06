import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Brain, Rocket, Coffee } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '4+', icon: Code2 },
  { label: 'Technologies', value: '20+', icon: Brain },
  { label: 'Years Coding', value: '2+', icon: Rocket },
  { label: 'Problems Solved', value: '200+', icon: Coffee },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.05 : 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-2xl font-medium text-text mb-6">
              Journey as a Developer
            </h3>
            <div className="space-y-4 text-text/75 leading-relaxed text-lg">
              <p>
                I'm a motivated Computer Science and Engineering undergraduate at VIT Chennai (CGPA: 9.09), passionate about learning, solving problems, and building practical software solutions.
              </p>
              <p>
                I work across full-stack web development—with React, TypeScript, Node.js, Express.js, MongoDB, and Firebase—alongside data science, machine learning, and cloud technologies including Google Cloud and AWS.
              </p>
              <p>
                As a quick learner who enjoys taking on new challenges, I strive to deliver reliable results through consistent effort, collaboration, and strong problem-solving.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                    boxShadow: '0 10px 25px -5px rgba(225, 29, 72, 0.25)',
                  }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass-card p-6 flex flex-col items-center justify-center text-center interactive"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent mb-4">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-3xl font-display font-bold text-text mb-2">
                    {stat.value}
                  </h4>
                  <p className="text-xs sm:text-sm text-text/60 font-medium uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { motion, useReducedMotion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'JavaScript'],
  },
  {
    title: 'Web Development',
    skills: ['React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Database & Cloud',
    skills: ['SQL', 'MongoDB', 'MongoDB Atlas', 'Firebase', 'AWS', 'Google Cloud'],
  },
  {
    title: 'Data Science & AI',
    skills: [
      'Data Analysis',
      'Machine Learning',
      'Natural Language Processing',
      'Probability & Statistics',
      'Foundations of Data Science'
    ],
  },
  {
    title: 'Core CS Fundamentals',
    skills: [
      'Data Structures & Algorithms',
      'Design & Analysis of Algorithms',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'Object Oriented Programming',
      'Computer Architecture & Organization',
      'Theory of Computation',
      'Software Engineering',
      'Cloud Architecture Design',
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Antigravity', 'RStudio', 'MATLAB', 'Keil', 'Canva'],
  },
  {
    title: 'Soft Skills',
    skills: ['Problem Solving', 'Communication', 'Teamwork', 'Leadership', 'Adaptability'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15, scale: shouldReduceMotion ? 1 : 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: shouldReduceMotion ? 0.05 : 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">
            Technical <span className="text-accent">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="text-2xl font-medium text-text mb-8 border-l-4 border-accent pl-4"
              >
                {category.title}
              </motion.h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={itemVariants}
                    whileHover={{
                      y: -5,
                      scale: 1.03,
                      boxShadow: '0 8px 20px -5px rgba(225, 29, 72, 0.25)',
                    }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="glass-card py-4 px-4 flex items-center justify-center text-center interactive cursor-default border border-border"
                  >
                    <span className="text-text font-medium text-sm leading-snug">{skill}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

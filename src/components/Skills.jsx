import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'HTML/CSS']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'GraphQL']
  },
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'C++', 'Java', 'Python']
  },
  {
    title: 'Database & Cloud',
    skills: ['MongoDB', 'PostgreSQL', 'AWS', 'Google Cloud', 'Firebase']
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Figma']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Technical <span className="text-accent">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title}>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-medium text-white mb-8 border-l-4 border-accent pl-4"
              >
                {category.title}
              </motion.h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: index * 0.05 + categoryIndex * 0.1 
                    }}
                    whileHover={{ 
                      y: -5,
                      scale: 1.05,
                      borderColor: 'rgba(220, 20, 60, 0.5)',
                      boxShadow: '0 10px 20px -10px rgba(220, 20, 60, 0.5)'
                    }}
                    className="glass-card py-4 px-6 text-center interactive cursor-default transition-colors border border-white/5"
                  >
                    <span className="text-white/90 font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

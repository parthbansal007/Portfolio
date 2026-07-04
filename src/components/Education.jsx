import { motion } from 'framer-motion';

const education = [
  {
    degree: 'Bachelor of Technology',
    major: 'Computer Science Engineering',
    institution: 'VIT Chennai',
    grade: 'CGPA : 9.09',
    year: '2024 - 2028',
    description: 'Focusing on advanced algorithms, distributed systems, and software engineering principles. Active member of technical clubs and open-source communities.'
  },
  {
    degree: 'Higher Secondary Education',
    major: 'Science (PCM)',
    institution: 'Guru Nanak Public School',
    year: '2022 - 2024',
    grade: 'Grade : 91.4%',
    description: 'Graduated with excellence, developing a strong foundation in mathematics and analytical problem-solving.'
  },
  {
    degree: 'Secondary Education',
    major: 'Class 10',
    institution: 'Manav Mangal Smart School',
    year: '2010 - 2022',
    grade: 'Grade : 97.6%',
    description: 'Graduated with excellence, developing a strong foundation in mathematics and analytical problem-solving.'
  }
];

const achievements = [
  'Winner of Smart India Hackathon 2024',
  'AWS Certified Solutions Architect Associate',
  'Published research paper on ML optimizations in cloud environments',
  'Top 1% on LeetCode with 500+ problems solved'
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Education & <span className="text-accent">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-medium text-white mb-8">Academic Journey</h3>
            <div className="relative border-l-2 border-accent/30 pl-8 space-y-12">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-background border-4 border-accent shadow-[0_0_10px_rgba(220,20,60,0.8)]"></div>
                  
                  <div className="glass-card p-6 interactive hover:shadow-[0_0_20px_rgba(220,20,60,0.15)] transition-all">
                    <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent text-sm font-bold mb-3">
                      {item.year}
                    </span>
                    <h4 className="text-xl font-display font-bold text-white mb-1">{item.degree}</h4>
                    <p className="text-white/80 font-medium mb-3">{item.major} | <span className="text-white/60">{item.institution}</span></p>
                    <p className="text-white/80 font-medium mb-3">{item.grade}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          {/* <div>
            <h3 className="text-2xl font-medium text-white mb-8">Key Achievements</h3>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6 flex items-start gap-4 interactive hover:border-accent/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                  </div>
                  <p className="text-white/80 text-lg">{achievement}</p>
                </motion.div>
              ))}
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Education;

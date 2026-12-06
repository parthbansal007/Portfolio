import { motion } from 'framer-motion';

const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    major: 'Computer Science & Engineering',
    institution: 'Vellore Institute of Technology, Chennai',
    grade: 'CGPA : 9.09',
    year: '2024 - 2028',
    description:
      'Building strong foundations in Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Cloud Architecture Design, and Data Science.',
  },
  {
    degree: 'Higher Secondary Education (Class XII)',
    major: 'Science (PCM)',
    institution: 'Guru Nanak Public School, Chandigarh',
    year: '2022 - 2024',
    grade: 'Percentage : 91.4%',
    description:
      'Graduated with strong academic performance, developing a solid foundation in mathematics and analytical problem-solving.',
  },
  {
    degree: 'Secondary Education (Class X)',
    major: 'Class 10',
    institution: 'Manav Mangal Smart School, Mohali',
    year: '2010 - 2022',
    grade: 'Percentage : 97.6%',
    description:
      'Completed secondary education with distinction, excelling across core academic subjects and analytical reasoning.',
  },
];

const achievements = [
  {
    title: 'Google Cloud Certified Associate Data Practitioner',
    type: 'Certification',
  },
  {
    title: 'SanDisk Hackathon — VIT Vellore',
    type: 'Hackathon',
  },
  {
    title: "ThinkRoot x Vortex '26 Hackathon — NIT Trichy",
    type: 'Hackathon',
  },
  {
    title: 'Solution Challenge 2026 — Build with AI by Google Developers Groups',
    type: 'Hackathon',
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">
            Education & <span className="text-accent">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-medium text-text mb-8">Academic Journey</h3>
            <div className="relative border-l-2 border-accent/30 pl-8 space-y-12">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-background border-4 border-accent shadow-[0_0_10px_rgba(225,29,72,0.8)]" />

                  <motion.div
                    whileHover={{
                      y: -4,
                      scale: 1.01,
                      boxShadow: '0 10px 25px -5px rgba(225, 29, 72, 0.2)',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="glass-card p-6 interactive"
                  >
                    <span className="inline-block py-1 px-3 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider mb-3">
                      {item.year}
                    </span>
                    <h4 className="text-xl font-display font-bold text-text mb-1">
                      {item.degree}
                    </h4>
                    <p className="text-text/80 font-medium mb-1">
                      {item.major} | <span className="text-text/60">{item.institution}</span>
                    </p>
                    <p className="text-accent font-semibold text-sm mb-3">{item.grade}</p>
                    <p className="text-text/70 text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hackathons & Certifications */}
          <div>
            <h3 className="text-2xl font-medium text-text mb-8">Hackathons & Certifications</h3>
            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    y: -4,
                    scale: 1.01,
                    boxShadow: '0 8px 20px -5px rgba(225, 29, 72, 0.2)',
                    transition: { type: 'spring', stiffness: 300, damping: 20 },
                  }}
                  className="glass-card p-6 flex items-start gap-4 interactive hover:border-accent/40"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-block py-0.5 px-2.5 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-wider">
                      {achievement.type}
                    </span>
                    <p className="text-text/85 text-base sm:text-lg">{achievement.title}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

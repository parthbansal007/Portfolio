import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-text mb-4">
            My <span className="text-accent">Resume</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-8" />
          <p className="text-text/70 text-base sm:text-lg max-w-2xl mx-auto">
            Grab a copy of my resume to see my detailed work experience, education, and technical skills.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8"
        >
          <motion.a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-surface border border-border hover:border-accent text-text rounded-full transition-all duration-300 interactive group shadow-sm"
          >
            <FileText className="text-accent group-hover:scale-110 transition-transform" />
            <span className="font-medium">Preview Resume</span>
          </motion.a>

          <motion.a
            href="/Resume.pdf"
            download
            whileHover={{
              y: -4,
              scale: 1.02,
              boxShadow: '0 10px 25px -5px rgba(225, 29, 72, 0.4)',
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-accent hover:bg-primary text-white rounded-full transition-all duration-300 interactive group shadow-md"
          >
            <Download className="group-hover:animate-bounce" />
            <span className="font-medium">Download PDF</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;

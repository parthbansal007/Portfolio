import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            My <span className="text-accent">Resume</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full mb-8"></div>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Grab a copy of my resume to see my detailed work experience, education, and technical skills.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card p-12 flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-full transition-all duration-300 interactive group"
          >
            <FileText className="text-accent group-hover:scale-110 transition-transform" />
            <span className="font-medium">Preview Resume</span>
          </a>
          
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-3 px-8 py-4 bg-accent hover:bg-primary text-white rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(220,20,60,0.4)] interactive group"
          >
            <Download className="group-hover:animate-bounce" />
            <span className="font-medium">Download PDF</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm as useReactHookForm } from 'react-hook-form';
import { Mail, MapPin, Phone, Linkedin, Github, Send, CheckCircle } from 'lucide-react';
import CodolioIcon from './CodolioIcon';

const Contact = () => {
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useReactHookForm();

  const onSubmit = async (data) => {
    try {
      // Send the data to Web3Forms API
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          from_name: 'Portfolio Contact Form'
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setIsSubmitSuccessful(true);
      } else {
        alert('Something went wrong. Please try again.');
        console.error(result);
      }
    } catch (error) {
      alert('Error sending message. Please try again later.');
      console.error(error);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-medium text-white mb-8">Let's Connect</h3>
            <p className="text-white/60 mb-12 text-lg">
              I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/40 mb-1">Email</div>
                  <a href="mailto:parthbansal234pb@gmail.com.com" className="hover:text-accent transition-colors interactive">parthbansal234pb@gmail.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/40 mb-1">Phone</div>
                  <a href="tel:+919877246482" className="hover:text-accent transition-colors interactive">+91 98772 46482</a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-sm text-white/40 mb-1">Location</div>
                  <span>Chennai, India</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a target="_blank" href="https://www.linkedin.com/in/parth-bansal-397714322/" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300 interactive">
                <Linkedin size={20} />
              </a>
              <a target="_blank" href="https://github.com/parthbansal007" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300 interactive">
                <Github size={20} />
              </a>
              <a target="_blank" href="https://codolio.com/profile/parth007" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:-translate-y-1 transition-all duration-300 interactive">
                <CodolioIcon size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {!isSubmitSuccessful ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit(onSubmit)} 
                  className="glass-card p-8 space-y-6"
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-2">Name</label>
                    <input
                      id="name"
                      type="text"
                      {...register('name', { required: true })}
                      className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors interactive"
                      placeholder="Peter Parker"
                    />
                    {errors.name && <span className="text-accent text-sm mt-1">This field is required</span>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-2">Email</label>
                    <input
                      id="email"
                      type="email"
                      {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                      className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors interactive"
                      placeholder="peter123@example.com"
                    />
                    {errors.email && <span className="text-accent text-sm mt-1">Valid email is required</span>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-white/60 mb-2">Subject</label>
                    <input
                      id="subject"
                      type="text"
                      {...register('subject', { required: true })}
                      className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors interactive"
                      placeholder="Project Inquiry"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/60 mb-2">Message</label>
                    <textarea
                      id="message"
                      rows="4"
                      {...register('message', { required: true })}
                      className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none interactive"
                      placeholder="Hello Parth, I would like to..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-accent hover:bg-primary text-white font-medium rounded-lg transition-colors interactive disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send size={18} />}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-4 h-full min-h-[400px]"
                >
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center text-accent mb-2">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-3xl font-display font-bold text-white">Message Sent!</h3>
                  <p className="text-white/60 text-lg">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => {
                      reset();
                      setIsSubmitSuccessful(false);
                    }}
                    className="mt-8 px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full transition-colors interactive"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

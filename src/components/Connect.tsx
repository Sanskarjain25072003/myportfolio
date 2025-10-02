import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const Connect: React.FC = () => {
  return (
    <section id="connect" className="min-h-screen flex items-center py-20 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-violet-900/20 to-black"></div>
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-radial-gradient-circle at-center from-transparent via-transparent to-black opacity-70"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 text-center w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-8"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Let's Connect
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-violet-600 to-purple-900 mx-auto"
          ></motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <p className="text-xl text-gray-300 mb-4">Email Me Directly →</p>
            <a href="mailto:jainsanskarakt@gmail.com" className="inline-flex items-center space-x-2 text-violet-400 hover:text-violet-300 text-lg font-semibold transition-colors">
              <Mail size={20} />
              <span>jainsanskarakt@gmail.com</span>
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center space-x-6 pt-8"
          >
            <a href="https://github.com/Sanskarjain25072003" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-900 rounded-full hover:bg-gray-800 transition-colors group border border-violet-900/50">
              <Github size={24} className="text-gray-300 group-hover:text-violet-400" />
            </a>
            <a href="linkedin.com/in/sanskar-jain-911168342" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-900 rounded-full hover:bg-gray-800 transition-colors group border border-violet-900/50">
              <Linkedin size={24} className="text-gray-300 group-hover:text-violet-400" />
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Blurry vignette effect at the bottom of section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Connect;
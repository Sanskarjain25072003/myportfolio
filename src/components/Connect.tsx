import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const Connect: React.FC = () => {
  return (
    <section id="connect" className="py-20 bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Let’s Connect</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div>
            <p className="text-xl text-gray-300 mb-4">Email Me Directly →</p>
            <a href="mailto:jainsanskarakt@gmail.com" className="inline-flex items-center space-x-2 text-blue-400 hover:text-blue-300 text-lg font-semibold transition-colors">
              <Mail size={20} />
              <span>jainsanskarakt@gmail.com</span>
            </a>
          </div>
          <div className="flex justify-center space-x-6 pt-8">
            <a href="https://github.com/sanskarjain" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors group">
              <Github size={24} className="text-gray-300 group-hover:text-white" />
            </a>
            <a href="https://linkedin.com/in/sanskarjain" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors group">
              <Linkedin size={24} className="text-gray-300 group-hover:text-white" />
            </a>
            <a href="https://twitter.com/sanskarjain" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors group">
              <Twitter size={24} className="text-gray-300 group-hover:text-white" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Connect;

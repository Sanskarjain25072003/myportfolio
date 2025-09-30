import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Who Am I?</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="prose prose-lg max-w-none text-gray-300 leading-relaxed"
        >
          <p className="text-xl mb-6">
            I’m Sanskar Jain, a final-year B.Tech student in Computer Science with a focus on Artificial Intelligence & Machine Learning. My core strength lies in full-stack web development, and I specialize in building modern web applications using the MERN stack. I'm passionate about scalable architecture, clean UI, and efficient backend systems.
          </p>
          <p className="text-xl">
            I enjoy blending intelligent systems with intuitive design — always eager to learn and contribute to meaningful projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

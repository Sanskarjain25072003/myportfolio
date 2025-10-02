import React from 'react';
import { motion } from 'framer-motion';
import Orb from './Orb';

const About: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-violet-900/20 to-black"></div>
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-radial-gradient-circle at-center from-transparent via-transparent to-black opacity-70"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-20 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Who Am I?
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-violet-600 to-purple-900 mx-auto"
          ></motion.div>
        </motion.div>
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="prose prose-lg max-w-none text-gray-300 leading-relaxed">
              <motion.p 
                className="text-xl mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                I'm Sanskar Jain, a final-year B.Tech student in Computer Science with a focus on Artificial Intelligence & Machine Learning. My core strength lies in full-stack web development, and I specialize in building modern web applications using the MERN stack. I'm passionate about scalable architecture, clean UI, and efficient backend systems.
              </motion.p>
              <motion.p 
                className="text-xl"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                I enjoy blending intelligent systems with intuitive design — always eager to learn and contribute to meaningful projects.
              </motion.p>

            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center max-sm:hidden"
          >
            <div className="w-80 h-80">
              <Orb hue={270} hoverIntensity={0.3} rotateOnHover={true} />
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Blurry vignette effect at the bottom of section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
};

export default About;
import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import pixelforge from "../assets/Pixelforge.png";
import baatcheet from "../assets/baatcheet.png";
import neobanking from "../assets/neobanking.png";
const projects = [
  {
    "title": "BaatCheet",
    "description": "Real-time chat application built with MERN stack, Socket.io, JWT authentication, and responsive UI.",
    "image": baatcheet,
    "github": "https://github.com/Sanskarjain25072003/BaatCheet",
    "demo": "https://baatcheet-chat.netlify.app"
  },
  {
    "title": "PixelForge",
    "description": "AI image generator platform engineered with MERN stack, OpenAI API, and responsive UI.",
    "image": pixelforge,
    "github": "https://github.com/Sanskarjain25072003/PixelForge",
    "demo": "https://pixelforge-ai.netlify.app"
  },
  {
    "title": "NeoBanking",
    "description": "Secure banking platform developed with MERN stack, JWT authentication, and Tailwind CSS UI.",
    "image": neobanking,
    "github": "https://github.com/Sanskarjain25072003/Neo_Banking",
    "demo": "https://neo-banking.netlify.app"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center py-20 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-violet-900/20 to-black"></div>
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-radial-gradient-circle at-center from-transparent via-transparent to-black opacity-70"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            My Work
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-violet-600 to-purple-900"
          ></motion.div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-black/30 via-violet-900/20 to-purple-900/30 backdrop-blur-lg rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group border border-violet-500/30"
              whileHover={{ y: -10 }}
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <motion.h3 
                  className="text-xl font-bold text-white mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  {project.title}
                </motion.h3>
                <motion.p 
                  className="text-gray-300 mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  {project.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="flex space-x-4"
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-violet-400 hover:text-violet-300 transition-colors">
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 transition-colors">
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Blurry vignette effect at the bottom of section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Projects;
import React from 'react';
import Typewriter from 'typewriter-effect';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const taglines = [
    "MERN Stack Developer crafting scalable web apps 💻",
    "AI & ML enthusiast building smart tech solutions 🤖",
    "Backend problem-solver with a love for clean APIs 🔧",
    "Always learning, always shipping modern code 🚀",
    "Final-year CSE student passionate about full-stack development 🎓"
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400/10 to-transparent"></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          Hi, I’m Sanskar Jain 👋
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
        >
          <div className="gradient-text font-semibold">
            <Typewriter
              options={{
                strings: taglines,
                autoStart: true,
                loop: true,
                delay: 75,
                deleteSpeed: 30,
              }}
            />
          </div>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 mx-auto transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <span>View My Work</span>
          <ArrowRight size={20} />
        </motion.button>
      </div>
      <style jsx>{`
        .gradient-text {
          background: linear-gradient(90deg, #00C9FF, #92FE9D, #FF6B6B);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientShift 3s ease-in-out infinite;
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
};

export default Hero;

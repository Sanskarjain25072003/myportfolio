import React, { useState, useEffect } from 'react';
import Typewriter from 'typewriter-effect';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HyperspeedWrapper from './HyperspeedWrapper';

const Hero: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const taglines = [
    "MERN Stack Developer crafting scalable web apps 💻",
    "AI & ML enthusiast building smart tech solutions 🤖",
    "Backend problem-solver with a love for clean APIs 🔧",
    "Always learning, always shipping modern code 🚀",
    "Final-year CSE student passionate about full-stack development 🎓"
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        {isClient && (
          <HyperspeedWrapper />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-black via-violet-900/20 to-black"></div>
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-radial-gradient-circle at-center from-transparent via-transparent to-black opacity-70"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold text-white mb-6"
        >
          Hi, I'm <br /> <span className="gradient-text">Sanskar Jain</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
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
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-gradient-to-r from-violet-600 to-purple-800 hover:from-violet-700 hover:to-purple-900 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 mx-auto transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          <span>View My Work</span>
          <ArrowRight size={20} />
        </motion.button>
      </div>
      
      {/* Blurry vignette effect at the bottom of section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
      
      <style>{`
        .gradient-text {
          background: linear-gradient(90deg, #8B5CF6, #A78BFA, #C084FC);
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
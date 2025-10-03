import React, { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Technology from './components/Technology';
import Projects from './components/Projects';
import Connect from './components/Connect';
import { motion } from 'framer-motion';

// Lazy load heavy components
const HyperSpeedWrapper = lazy(() => import('./components/HyperspeedWrapper'));

function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-black"></div>}>
        <Hero />
      </Suspense>
      <About />
      <Technology />
      <Projects />
      <Connect />
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-8 text-center border-t border-violet-900/50"
      >
        <p className="text-gray-400">&copy; 2025 Sanskar Jain. Built with React & Tailwind.</p>
      </motion.footer>
    </div>
  );
}

export default App;
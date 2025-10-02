import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-purple-700 bg-clip-text text-transparent">
              Sanskar.Dev
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-violet-400 transition-colors duration-200">About</button>
            <button onClick={() => scrollToSection('technology')} className="text-gray-300 hover:text-violet-400 transition-colors duration-200">Technology</button>
            <button onClick={() => scrollToSection('projects')} className="text-gray-300 hover:text-violet-400 transition-colors duration-200">Projects</button>
            <button onClick={() => scrollToSection('connect')} className="text-gray-300 hover:text-violet-400 transition-colors duration-200">Connect</button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-violet-400">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-violet-900/50">
          <div className="px-4 py-4 space-y-4">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-gray-300 hover:text-violet-400 py-2">About</button>
            <button onClick={() => scrollToSection('technology')} className="block w-full text-left text-gray-300 hover:text-violet-400 py-2">Technology</button>
            <button onClick={() => scrollToSection('projects')} className="block w-full text-left text-gray-300 hover:text-violet-400 py-2">Projects</button>
            <button onClick={() => scrollToSection('connect')} className="block w-full text-left text-gray-300 hover:text-violet-400 py-2">Connect</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
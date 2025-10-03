import React from 'react';
import LaserFlow from './LaserFlow';

const Technology: React.FC = () => {
  return (
    <section id="technology" className="min-h-screen py-20 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-violet-900/20 to-black"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Section Header */}
        <div className=" mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Tech Stack & Tools</h2>
          <div className="h-1 bg-gradient-to-r from-violet-600 to-purple-900 w-24"></div>
        </div>
        
        {/* LaserFlow effect - positioned at the top with more height and moved right */}
        <div className="absolute -top-16 left-4 right-0 h-[34rem] z-50 max-sm:h-[33.75rem]">
          <LaserFlow 
            color="#8B5CF6"
            horizontalSizing={0.9}
            verticalSizing={4}
            wispDensity={1}
            wispSpeed={11}
            wispIntensity={5}
            flowSpeed={0.35}
            flowStrength={0.25}
            fogIntensity={0.45}
            fogScale={0.3}
            fogFallSpeed={0.6}
            decay={1.1}
            falloffStart={1.2}
            className="w-full h-full"
          />
        </div>
        
        {/* Content box - positioned lower to be hit by laser */}
        <div className="border-2 border-violet-700 rounded-lg bg-gradient-to-br from-black/30 via-violet-900/20 to-purple-900/30 backdrop-blur-lg w-full max-w-4xl mx-auto mt-36 relative z-40">
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-black/30 via-violet-900/20 to-purple-900/30 backdrop-blur-lg rounded-lg p-6 border border-violet-500/30 flex flex-col items-center text-center">
                <h3 className="text-xl font-semibold text-white mb-4">Frontend</h3>
                <ul className="space-y-2">
                  <li className="text-gray-300">React.js</li>
                  <li className="text-gray-300">JavaScript</li>
                  <li className="text-gray-300">TailwindCSS</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-black/30 via-violet-900/20 to-purple-900/30 backdrop-blur-lg rounded-lg p-6 border border-violet-500/30 flex flex-col items-center text-center">
                <h3 className="text-xl font-semibold text-white mb-4">Backend</h3>
                <ul className="space-y-2">
                  <li className="text-gray-300">Node.js</li>
                  <li className="text-gray-300">Express.js</li>
                  <li className="text-gray-300">REST APIs</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-black/30 via-violet-900/20 to-purple-900/30 backdrop-blur-lg rounded-lg p-6 border border-violet-500/30 flex flex-col items-center text-center">
                <h3 className="text-xl font-semibold text-white mb-4">Database</h3>
                <ul className="space-y-2">
                  <li className="text-gray-300">MongoDB</li>
                  <li className="text-gray-300">Firebase</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-black/30 via-violet-900/20 to-purple-900/30 backdrop-blur-lg rounded-lg p-6 border border-violet-500/30 flex flex-col items-center text-center">
                <h3 className="text-xl font-semibold text-white mb-4">Tools</h3>
                <ul className="space-y-2">
                  <li className="text-gray-300">Git & GitHub</li>
                  <li className="text-gray-300">VS Code</li>
                  <li className="text-gray-300">Postman</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Blurry vignette effect at the bottom of section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>

    </section>
  );
};

export default Technology;
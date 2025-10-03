import React from 'react';

const SimpleBackground: React.FC = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-black via-violet-900/20 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-900/10 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/5 to-transparent"></div>
      
      {/* Simple animated elements for visual interest without heavy WebGL */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-violet-500/30 animate-pulse"></div>
      <div className="absolute top-3/4 right-1/4 w-6 h-6 rounded-full bg-purple-500/20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-3/4 w-3 h-3 rounded-full bg-fuchsia-500/40 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        .animate-pulse {
          animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default SimpleBackground;
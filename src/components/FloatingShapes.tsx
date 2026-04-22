import React from 'react';

const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 blur-xl floating animate-pulse-glow" />
      <div className="absolute top-3/4 right-1/4 w-24 h-24 rounded-full bg-gradient-to-r from-neon-purple/30 to-neon-green/20 blur-xl floating-delayed" />
      <div className="absolute top-1/2 right-1/3 w-16 h-16 rounded-full bg-neon-green/30 blur-lg floating" />
      <div className="absolute bottom-1/4 left-1/3 w-40 h-40 rounded-full bg-gradient-to-r from-neon-cyan/15 to-neon-purple/15 blur-2xl floating-delayed animate-scale-pulse" />
      
      {/* Geometric Shapes */}
      <div className="absolute top-1/3 right-1/4 w-20 h-20 border border-neon-cyan/30 rotate-45 floating animate-rotate-slow" />
      <div className="absolute bottom-1/3 left-1/4 w-12 h-12 border border-neon-purple/40 floating-delayed" />
      
      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-[radial-gradient(rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse" />
      </div>
    </div>
  );
};

export default FloatingShapes;
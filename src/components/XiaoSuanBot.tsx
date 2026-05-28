import { motion } from 'motion/react';
import React from 'react';

interface BotProps {
  emotion: 'happy' | 'thinking' | 'sad' | 'surprised';
}

export const XiaoSuanBot: React.FC<BotProps> = ({ emotion }) => {
  const getEyes = () => {
    switch (emotion) {
      case 'happy': return '^^';
      case 'sad': return 'o_o';
      case 'surprised': return 'O_O';
      case 'thinking': return '._.';
      default: return 'o_o';
    }
  };

  return (
    <motion.div 
      className="relative w-40 h-40"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
        {/* Antenna */}
        <motion.circle 
          cx="100" cy="20" r="10" fill="#fbbf24"
          animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <line x1="100" y1="20" x2="100" y2="50" stroke="#4b5563" strokeWidth="6" />

        {/* Body */}
        <rect x="40" y="50" width="120" height="110" rx="40" fill="#3b82f6" />
        <rect x="50" y="60" width="100" height="90" rx="30" fill="#60a5fa" />

        {/* Screen/Face */}
        <rect x="60" y="75" width="80" height="50" rx="10" fill="#1f2937" />
        <text 
          x="100" y="110" 
          textAnchor="middle" 
          fill="#4ade80" 
          fontSize="24" 
          fontWeight="bold"
          fontFamily="monospace"
        >
          {getEyes()}
        </text>

        {/* Backpack */}
        <rect x="30" y="80" width="15" height="60" rx="5" fill="#ef4444" />
        
        {/* Legs */}
        <rect x="65" y="160" width="20" height="15" rx="5" fill="#4b5563" />
        <rect x="115" y="160" width="20" height="15" rx="5" fill="#4b5563" />
      </svg>
      
      {/* Energy Glow */}
      <motion.div 
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-4 bg-blue-400/20 blur-xl rounded-full"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
};

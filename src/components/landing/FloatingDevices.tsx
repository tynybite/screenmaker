'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface FloatingDeviceProps {
  className?: string;
  delay?: number;
}

const FloatingDevice: React.FC<FloatingDeviceProps> = ({ className = '', delay = 0 }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 2, 0, -2, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        {/* iPhone Frame */}
        <div className="relative w-[280px] h-[570px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-[3rem] p-2 shadow-2xl">
          {/* Inner bezel */}
          <div className="absolute inset-[6px] bg-black rounded-[2.5rem] overflow-hidden">
            {/* Dynamic Island */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-10" />
            
            {/* Screen Content */}
            <div className="w-full h-full bg-gradient-to-br from-coral-400 via-orange-300 to-teal-400 flex flex-col items-center justify-center p-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 flex items-center justify-center">
                <span className="text-3xl">📱</span>
              </div>
              <div className="text-white text-center">
                <h3 className="font-bold text-xl mb-1">My App</h3>
                <p className="text-sm opacity-80">Beautiful Screenshot</p>
              </div>
              <div className="mt-8 space-y-3 w-full">
                <div className="h-10 bg-white/20 backdrop-blur-sm rounded-xl" />
                <div className="h-10 bg-white/20 backdrop-blur-sm rounded-xl" />
                <div className="h-10 bg-white/30 backdrop-blur-sm rounded-xl" />
              </div>
            </div>
          </div>
          
          {/* Side buttons */}
          <div className="absolute -right-1 top-28 w-1 h-12 bg-slate-700 rounded-l-sm" />
          <div className="absolute -right-1 top-44 w-1 h-12 bg-slate-700 rounded-l-sm" />
          <div className="absolute -left-1 top-32 w-1 h-16 bg-slate-700 rounded-r-sm" />
        </div>
      </motion.div>
    </motion.div>
  );
};

const FloatingTablet: React.FC<FloatingDeviceProps> = ({ className = '', delay = 0 }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [-3, -1, -3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        {/* iPad Frame */}
        <div className="relative w-[200px] h-[280px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-[1.5rem] p-1.5 shadow-xl">
          <div className="absolute inset-[4px] bg-black rounded-[1.25rem] overflow-hidden">
            {/* Screen Content */}
            <div className="w-full h-full bg-gradient-to-br from-teal-400 via-emerald-300 to-cyan-400 flex flex-col items-center justify-center p-4">
              <div className="text-white text-center">
                <span className="text-4xl mb-2 block">📊</span>
                <p className="text-xs font-medium opacity-90">Dashboard View</p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 w-full">
                <div className="h-8 bg-white/20 backdrop-blur-sm rounded-lg" />
                <div className="h-8 bg-white/20 backdrop-blur-sm rounded-lg" />
                <div className="h-8 bg-white/25 backdrop-blur-sm rounded-lg" />
                <div className="h-8 bg-white/25 backdrop-blur-sm rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FloatingDevices: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-coral-400/30 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-teal-400/30 rounded-full blur-3xl" />
      
      {/* Main phone */}
      <FloatingDevice className="z-20" delay={0.2} />
      
      {/* Tablet behind */}
      <FloatingTablet className="absolute -left-8 top-20 z-10 opacity-80" delay={0.4} />
      
      {/* Small phone */}
      <motion.div
        className="absolute -right-4 bottom-24 z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [5, 3, 5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="w-[140px] h-[280px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-[2rem] p-1 shadow-lg">
            <div className="absolute inset-[4px] bg-black rounded-[1.75rem] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-orange-400 via-amber-300 to-yellow-400 flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export { FloatingDevice, FloatingTablet };
export default FloatingDevices;

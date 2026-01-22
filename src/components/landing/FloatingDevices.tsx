'use client';

import { motion } from 'framer-motion';
import { MousePointer2, Smartphone, BarChart3, Star } from 'lucide-react';
import Image from 'next/image';

interface FloatingDeviceProps {
  className?: string;
  delay?: number;
}

// Optimized FloatingDevice using CSS animation for zero-overhead float
const FloatingDevice: React.FC<FloatingDeviceProps & { animateEntry?: boolean }> = ({ className = '', delay = 0, animateEntry = true }) => {
  // For LCP, we want the main device to be visible immediately if animateEntry is false
  const initial = animateEntry ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 };
  
  return (
    <motion.div
      className={`relative ${className}`}
      initial={initial}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {/* Zero overhead CSS float animation via class */}
      <div className="float-animation relative">
        {/* iPhone Frame */}
        <div className="relative w-[280px] h-[570px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-[3rem] p-2 shadow-2xl">
          {/* Inner bezel */}
          <div className="absolute inset-[6px] bg-black rounded-[2.5rem] overflow-hidden">
            {/* Dynamic Island */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-10" />
            
            {/* Screen Content */}
            <div className="w-full h-full bg-gradient-to-br from-coral-400 via-orange-300 to-teal-400 flex flex-col items-center justify-center p-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-white" />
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
      </div>
    </motion.div>
  );
};

const FloatingTablet: React.FC<FloatingDeviceProps> = ({ className = '', delay = 0 }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {/* CSS float with delay to desync from phone */}
      <div className="float-animation relative" style={{ animationDelay: '-2s' }}>
        {/* iPad Frame */}
        <div className="relative w-[200px] h-[280px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-[1.5rem] p-1.5 shadow-xl">
          <div className="absolute inset-[4px] bg-black rounded-[1.25rem] overflow-hidden">
            {/* Screen Content */}
            <div className="w-full h-full bg-gradient-to-br from-teal-400 via-emerald-300 to-cyan-400 flex flex-col items-center justify-center p-4">
              <div className="text-white text-center">
                <BarChart3 className="w-10 h-10 mx-auto mb-2 text-white" />
                <p className="text-xs font-medium opacity-90">Dashboard</p>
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
      </div>
    </motion.div>
  );
};

const FloatingDevices: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center pointer-events-none">
      {/* Background glow effects - Static for performance */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-coral-400/20 rounded-full blur-2xl" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl" />
      
      {/* Device Cluster Container - keeps everything grouped */}
      <div className="relative w-[300px] md:w-[400px] h-[600px] flex items-center justify-center">
        {/* Tablet behind - Positioned relative to cluster */}
        <FloatingTablet className="absolute -left-12 top-1/2 -translate-y-1/2 z-10 opacity-90 scale-90" delay={0.2} />
        
        {/* Main phone - Centered - No entry animation for LCP */}
        <FloatingDevice className="relative z-20 scale-100 md:scale-110" delay={0.1} animateEntry={false} />
        
        {/* Small phone - Positioned relative to cluster */}
        <motion.div
          className="absolute -right-8 -bottom-4 z-30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="float-animation w-[140px] h-[280px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-[2rem] p-1 shadow-2xl" style={{ animationDelay: '-1s' }}>
            <div className="absolute inset-[4px] bg-black rounded-[1.75rem] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-orange-400 via-amber-300 to-yellow-400 flex items-center justify-center">
                <Star className="w-8 h-8 text-white fill-white/50" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export { FloatingDevice, FloatingTablet };
export default FloatingDevices;

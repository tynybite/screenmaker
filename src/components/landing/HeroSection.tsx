'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { 
  Smartphone, 
  Image as ImageIcon, 
  Palette, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Star,
  Box
} from 'lucide-react';
import Link from 'next/link';

import Magnet from '@/components/ui/Magnet';
import FloatingDevices from '@/components/landing/FloatingDevices';
import { InfiniteGrid } from '@/components/ui/infinite-grid';
import { AppleLogo } from '@/components/ui/AppleLogo';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  
  // Direct transforms without springs - much smoother 60fps
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0.7, 1], [1, 0]);
  
  return (
    <section ref={containerRef}>
      <InfiniteGrid 
        className="min-h-screen pt-8"
      >
      {/* Main content with parallax */}
      <motion.div 
        style={{ y: heroY, opacity: heroOpacity }}
        className="container mx-auto px-4 relative z-10 gpu-accelerated"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left content */}
            <div className="text-center lg:text-left">
              {/* Animated badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-lg shadow-slate-900/5 border border-slate-100 mb-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="w-4 h-4 text-coral-500" />
                </motion.div>
                <span className="text-sm font-semibold text-slate-700">
                  100% Free • No Watermarks
                </span>
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </motion.div>
              
              {/* Main headline - LCP Candidate */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-6">
                <span className="block">The Final Polish</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coral-500 via-orange-500 to-teal-500">
                  Before You Launch
                </span>
              </h1>
              
              <div className="relative mb-8">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-xl md:text-2xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                >
                  The <span className="font-semibold text-slate-900">all-in-one branding tool</span> for developers. 
                  Create stunning screenshots, feature graphics, and icons in minutes.
                </motion.p>
              </div>
              
              {/* Feature chips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8"
              >
                {[
                  { icon: Smartphone, label: 'Screenshots' },
                  { icon: ImageIcon, label: 'Feature Graphics' },
                  { icon: Box, label: 'App Icons' },
                  { icon: Palette, label: 'Templates' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full border border-slate-200 text-sm text-slate-600"
                  >
                    <item.icon className="w-4 h-4 text-coral-500" />
                    <span>{item.label}</span>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* CTA Buttons with compact pill design */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10"
              >
                <Link href="/studio">
                  <Magnet padding={50} magnetStrength={1.5}>
                    <motion.button
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative px-6 py-2.5 bg-slate-900 text-white font-semibold text-base rounded-none shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30 transition-all overflow-hidden cursor-pointer whitespace-nowrap"
                    >
                      {/* Subtle animated gradient background on hover */}
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-coral-500 via-orange-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <span className="relative z-10 flex items-center gap-2">
                        Start Creating
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </motion.button>
                  </Magnet>
                </Link>
                
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: '#f8fafc' }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-6 py-2.5 bg-white text-slate-700 font-medium text-base rounded-none border border-slate-200 hover:border-slate-300 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <AppleLogo className="w-4 h-4 text-slate-900" />
                  Download for macOS
                </motion.button>
              </motion.div>
              
              {/* Social proof - Clean standalone row */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex items-center gap-4 justify-center lg:justify-start"
              >
                <div className="flex -space-x-3">
                  {['from-coral-400 to-rose-500', 'from-orange-400 to-amber-500', 'from-teal-400 to-cyan-500', 'from-emerald-400 to-green-500'].map((gradient, i) => (
                    <motion.div 
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.9 + i * 0.1, type: 'spring' }}
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} border-2 border-white shadow-md`}
                    />
                  ))}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.3, type: 'spring' }}
                    className="w-10 h-10 rounded-full bg-slate-50 border-2 border-white shadow-md flex items-center justify-center text-[10px] font-bold text-slate-500"
                  >
                    +1K
                  </motion.div>
                </div>
                <div className="text-xs font-medium text-slate-500 tracking-tight">
                  Trusted by <span className="font-bold text-slate-900">1,200+ developers</span> worldwide
                </div>
              </motion.div>
            </div>
            
            {/* Right content - Device Showcase */}
            <div className="relative h-[500px] lg:h-[600px]">
              <FloatingDevices />
              
              {/* Floating UI cards */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                style={{ y: useTransform(scrollYProgress, [0, 1], [0, 50]) }}
                className="absolute top-10 left-0 bg-white rounded-2xl p-4 shadow-xl shadow-slate-900/10 border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Export Ready</p>
                    <p className="text-xs text-slate-500">All sizes included</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                style={{ y: useTransform(scrollYProgress, [0, 1], [0, 80]) }}
                className="absolute bottom-20 right-0 bg-white rounded-2xl p-4 shadow-xl shadow-slate-900/10 border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-coral-400 to-orange-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Under 5 Minutes</p>
                    <p className="text-xs text-slate-500">No design skills needed</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Refined Minimalist Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3"
        >
          <div className="w-[18px] h-[30px] rounded-full border-2 border-slate-300 flex justify-center p-1">
            <motion.div
              animate={{ 
                y: [0, 10, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-1 h-1.5 rounded-full bg-slate-400"
            />
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">
            Scroll
          </span>
        </motion.div>
      </motion.div>
      </InfiniteGrid>
    </section>
  );
}

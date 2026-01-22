
'use client';

import { motion } from 'framer-motion';
import { 
  Download, 
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import AnimatedContent from '@/components/ui/AnimatedContent';
import Magnet from '@/components/ui/Magnet';

export default function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-slate-900 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-coral-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[120px]" />
        
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <AnimatedContent>
            <div className="max-w-lg">
              {/* Stats row */}
              <div className="flex items-center gap-6 mb-8">
                <div className="flex -space-x-3">
                  {[
                    'from-coral-400 to-rose-500',
                    'from-orange-400 to-amber-500',
                    'from-teal-400 to-emerald-500',
                    'from-blue-400 to-cyan-500',
                  ].map((gradient, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} border-2 border-slate-900 flex items-center justify-center text-lg`}
                    >
                      {['⭐', '🎨', '📱', '🚀'][i]}
                    </motion.div>
                  ))}
                </div>
                <div className="text-white/70 text-sm">
                  <span className="text-white font-bold">1,000+</span> creators this month
                </div>
              </div>

              {/* Main headline */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Launch Your App
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coral-400 via-orange-400 to-teal-400">
                  With Confidence
                </span>
              </h2>

              <p className="text-xl text-slate-300 leading-relaxed mb-10 max-w-md">
                Professional screenshots make users 40% more likely to download. 
                Start creating in seconds — completely free.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Magnet padding={60} magnetStrength={2.5}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-8 py-5 bg-white text-slate-900 font-bold text-lg rounded-2xl shadow-2xl shadow-white/10 hover:shadow-white/20 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <span>Start Creating Now</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Magnet>
                
                <button className="px-8 py-5 border-2 border-white/20 text-white font-semibold rounded-2xl hover:bg-white/5 hover:border-white/30 transition-all duration-300 cursor-pointer">
                  See Examples
                </button>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex items-center gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>No signup</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>No watermarks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>Export instantly</span>
                </div>
              </div>
            </div>
          </AnimatedContent>

          {/* Right - 3D Device Stack */}
          <AnimatedContent delay={0.2}>
            <div className="relative h-[500px] hidden lg:flex items-center justify-center">
              {/* Stacked device mockups */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 1, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute z-30"
                style={{ perspective: '1000px' }}
              >
                {/* Main phone */}
                <div 
                  className="w-[280px] h-[540px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-[3rem] p-2 shadow-2xl"
                  style={{ transform: 'rotateY(-5deg) rotateX(5deg)' }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-coral-400 via-orange-400 to-teal-400 rounded-[2.5rem] flex items-center justify-center">
                    <div className="text-white text-center">
                      <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-80" />
                      <p className="font-bold text-xl">Your App</p>
                      <p className="text-sm opacity-70">Looking stunning</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Background phone - left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
                className="absolute -left-8 z-20 opacity-60"
              >
                <div 
                  className="w-[220px] h-[420px] bg-gradient-to-br from-slate-700 to-slate-800 rounded-[2.5rem] p-1.5 shadow-xl"
                  style={{ transform: 'rotateY(20deg) rotateX(5deg) translateZ(-50px)' }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-teal-500 to-cyan-500 rounded-[2.2rem]" />
                </div>
              </motion.div>

              {/* Background phone - right */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                className="absolute -right-4 z-10 opacity-40"
              >
                <div 
                  className="w-[200px] h-[380px] bg-gradient-to-br from-slate-600 to-slate-700 rounded-[2rem] p-1 shadow-lg"
                  style={{ transform: 'rotateY(-25deg) rotateX(5deg) translateZ(-100px)' }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-orange-400 to-rose-400 rounded-[1.8rem]" />
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                animate={{ y: [0, -5, 0] }}
                className="absolute -bottom-4 right-10 z-40 bg-white rounded-2xl px-5 py-3 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center">
                    <Download className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Export Ready</p>
                    <p className="text-xs text-slate-500">8 sizes included</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

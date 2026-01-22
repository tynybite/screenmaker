'use client';

import { motion } from 'framer-motion';
import { useRef, ReactNode } from 'react';
import { useInView } from 'framer-motion';
import { 
  Smartphone, 
  Download, 
  Palette, 
  Layers, 
  Zap,
  Sparkles,
  ArrowRight
} from 'lucide-react';

// Simple reveal on scroll - using transform and opacity only (GPU accelerated)
const RevealOnScroll = ({ 
  children, 
  className = '', 
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ 
        duration: 0.5, 
        delay, 
        ease: [0.25, 0.1, 0.25, 1] // Smooth ease-out
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function FeaturesSection() {
  const primaryFeatures = [
    {
      icon: Smartphone,
      title: "Device Mockups",
      description: "High-fidelity iPhone, Pixel, Galaxy, and iPad frames. Just upload your screenshot and watch it transform.",
      tier: "free",
      visual: "phone"
    },
    {
      icon: Layers,
      title: "Layer Editor",
      description: "Full creative control. Add text, shapes, gradients, and assets. Move, resize, rotate — pixel-perfect precision.",
      tier: "free",
      visual: "layers"
    },
    {
      icon: Download,
      title: "Bulk Export",
      description: "Export all required sizes for Play Console & App Store in one ZIP. Save hours of manual resizing.",
      tier: "free",
      visual: "export"
    }
  ];

  const premiumFeatures = [
    {
      icon: Palette,
      title: "Premium Templates",
      description: "Exclusive gradient backgrounds, 3D mockups, and lifestyle scenes. Sign in to unlock.",
      tier: "premium"
    },
    {
      icon: Sparkles,
      title: "AI Text Suggestions",
      description: "Generate compelling app descriptions and feature highlights with one click.",
      tier: "premium"
    },
    {
      icon: Zap,
      title: "Brand Kit",
      description: "Save your colors, fonts, and logos. Apply consistent branding across all graphics instantly.",
      tier: "premium"
    }
  ];

  return (
    <section id="features" className="py-24 lg:py-48 bg-slate-950 relative overflow-hidden">
      {/* Optimized Background - Static gradients instead of moving layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Static blurred blobs (CSS only) */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-coral-500/10 via-orange-500/5 to-transparent rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-60 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-teal-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl opacity-50" />
        
        {/* Grid pattern overlay - Static */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
        
        {/* Grain texture - Static */}
        <div 
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header - Simple Reveal */}
        <div className="mb-20 lg:mb-32">
          <RevealOnScroll>
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-16 bg-gradient-to-r from-coral-500 to-transparent" />
                <span className="text-coral-400 font-mono text-sm tracking-widest uppercase">
                  Powerful Features
                </span>
              </div>
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-8">
                <span>Everything</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coral-400 via-orange-400 to-teal-400 mt-2">
                  You Need
                </span>
              </h2>
              
              <p className="text-xl md:text-2xl text-slate-400 max-w-xl leading-relaxed">
                Professional tools. Zero learning curve. 
                Create store-ready graphics in minutes, not hours.
              </p>
            </div>
          </RevealOnScroll>
        </div>

        {/* Primary Features - ASYMMETRIC STAGGERED LAYOUT */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 mb-16">
          {/* Large feature card - spans 7 columns */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className="lg:col-span-7 cursor-pointer group"
          >
            <div className="relative h-full bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-[2rem] p-8 lg:p-10 border border-slate-700/50 hover:border-coral-500/30 transition-colors overflow-hidden">
              {/* Animated background glow */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-coral-500/10 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              
              {/* Content */}
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-coral-500 to-orange-500 flex items-center justify-center shadow-lg shadow-coral-500/20">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-coral-500/20 text-coral-400 text-xs font-bold uppercase tracking-wider">
                      Core
                    </span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                    Device Mockups
                  </h3>
                  <p className="text-lg text-slate-400 leading-relaxed max-w-md">
                    High-fidelity iPhone, Pixel, Galaxy, and iPad frames. Just upload your screenshot and watch it transform into a stunning mockup.
                  </p>
                </div>
                
                {/* Floating device preview */}
                <div className="relative w-48 lg:w-56 flex-shrink-0">
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-32 h-64 bg-gradient-to-br from-slate-700 to-slate-800 rounded-[2rem] p-1 shadow-2xl mx-auto">
                      <div className="w-full h-full bg-gradient-to-br from-coral-400 via-orange-400 to-teal-400 rounded-[1.75rem] flex items-center justify-center">
                        <span className="text-4xl">📱</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stacked feature cards - spans 5 columns */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {primaryFeatures.slice(1).map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, x: 30 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 4, transition: { type: "spring", stiffness: 400, damping: 25 } }}
                className="group cursor-pointer"
              >
                <div className="relative bg-slate-800/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-teal-500/30 hover:bg-slate-800/80 transition-all">
                  <div className="flex items-start gap-5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0 group-hover:from-teal-500/30 group-hover:to-cyan-500/30 transition-colors">
                      <feature.icon className="w-5 h-5 text-teal-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Premium Features Banner - Horizontal Scroll Reveal */}
        <motion.div
          id="pricing"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Premium section header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-gradient-to-r from-orange-500 to-transparent" />
              <h3 className="text-2xl font-bold text-white">
                Premium Features
              </h3>
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider border border-orange-500/30">
                Sign in to unlock
              </span>
            </div>
          </div>

          {/* Premium feature cards - Horizontal layout */}
          <div className="grid md:grid-cols-3 gap-5">
            {premiumFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 } 
                }}
                className="group cursor-pointer"
              >
                <div className="relative h-full bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-orange-500/40 overflow-hidden transition-colors">
                  {/* Premium shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  {/* Lock icon for premium */}
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <svg className="w-3 h-3 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center mb-4">
                      <feature.icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sign in CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center"
          >
            <button className="group inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all cursor-pointer">
              <span>Sign in for Premium</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

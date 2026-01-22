'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { 
  Smartphone, 
  Image as ImageIcon, 
  Download, 
  Palette, 
  Layers, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Play,
  Apple,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import BlurText from '@/components/ui/BlurText';
import GradientText from '@/components/ui/GradientText';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Magnet from '@/components/ui/Magnet';
import AnimatedContent from '@/components/ui/AnimatedContent';
import FloatingDevices from '@/components/landing/FloatingDevices';

// Hero Section
function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF5F5] via-[#F8FFF8] to-[#F0FDFF]"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating blobs */}
        <motion.div 
          className="absolute -top-20 -left-20 w-96 h-96 bg-coral-200/40 blob blur-3xl"
          animate={{ 
            x: [0, 30, 0],
            y: [0, -20, 0] 
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-1/3 -right-32 w-80 h-80 bg-teal-200/40 blob blur-3xl"
          animate={{ 
            x: [0, -20, 0],
            y: [0, 30, 0] 
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 left-1/4 w-64 h-64 bg-orange-200/30 blob blur-3xl"
          animate={{ 
            x: [0, 20, 0],
            y: [0, -30, 0] 
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
      </div>

      <motion.div 
        className="container mx-auto px-4 py-20 lg:py-32"
        style={{ y, opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-coral-200 text-sm font-medium text-coral-600 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>100% Free • No Watermarks</span>
            </motion.div>
            
            {/* Main headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                <BlurText 
                  text="App Store" 
                  className="block"
                  delay={100}
                  animateBy="words"
                />
                <span className="block mt-2">
                  <GradientText 
                    colors={['#FF6B6B', '#FFA94D', '#20C997']}
                    animationSpeed={6}
                    className="font-extrabold"
                  >
                    Graphics
                  </GradientText>
                  {' '}
                  <BlurText 
                    text="in Minutes" 
                    className="inline"
                    delay={200}
                    animateBy="words"
                  />
                </span>
              </h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Create stunning screenshots, feature graphics, and app icons for 
                <span className="text-coral-500 font-semibold"> Play Store</span> & 
                <span className="text-slate-800 font-semibold"> App Store</span> — 
                without design skills.
              </motion.p>
            </div>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Magnet padding={50} magnetStrength={3}>
                <button className="group relative px-8 py-4 bg-gradient-to-r from-coral-400 via-orange-400 to-teal-400 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <span className="relative z-10 flex items-center gap-2">
                    Start Creating — It's Free
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-coral-500 via-orange-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </Magnet>
              
              <button className="px-8 py-4 bg-white text-slate-700 font-semibold text-lg rounded-2xl border-2 border-slate-200 hover:border-coral-300 hover:text-coral-600 transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>
            
            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start text-slate-500"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i} 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-coral-300 to-orange-300 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                  >
                    {['🚀', '⭐', '💎', '🎨', '📱'][i-1]}
                  </div>
                ))}
              </div>
              <p className="text-sm">
                <span className="font-bold text-slate-700">1,000+</span> developers trust ScreenMaker
              </p>
            </motion.div>
          </div>
          
          {/* Right content - Floating devices */}
          <div className="relative h-[500px] lg:h-[600px]">
            <FloatingDevices />
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-slate-400"
          >
            <span className="text-sm font-medium">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// Features Section - RADICAL ASYMMETRIC LAYOUT with Parallax
function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  
  // Parallax transforms for depth layers
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const scale1 = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);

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
    <section 
      ref={containerRef}
      className="py-32 lg:py-48 bg-slate-950 relative overflow-hidden"
    >
      {/* Parallax background layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep background orb */}
        <motion.div 
          style={{ y: y1, rotate: rotate1 }}
          className="absolute -top-40 -right-40 w-[800px] h-[800px] bg-gradient-to-br from-coral-500/20 via-orange-500/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute -bottom-60 -left-40 w-[600px] h-[600px] bg-gradient-to-tr from-teal-500/20 via-cyan-500/10 to-transparent rounded-full blur-3xl"
        />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
        
        {/* Grain texture */}
        <div 
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* MASSIVE Typography Header - Left Aligned */}
        <motion.div 
          style={{ y: y3, scale: scale1 }}
          className="mb-24 lg:mb-32"
        >
          <AnimatedContent>
            <div className="max-w-5xl">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="h-px w-16 bg-gradient-to-r from-coral-500 to-transparent" />
                <span className="text-coral-400 font-mono text-sm tracking-widest uppercase">
                  Powerful Features
                </span>
              </motion.div>
              
              <h2 className="text-6xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[0.9] tracking-tight mb-8">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="block"
                >
                  Everything
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-coral-400 via-orange-400 to-teal-400"
                >
                  You Need
                </motion.span>
              </h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xl md:text-2xl text-slate-400 max-w-xl leading-relaxed"
              >
                Professional tools. Zero learning curve. 
                Create store-ready graphics in minutes, not hours.
              </motion.p>
            </div>
          </AnimatedContent>
        </motion.div>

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

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Upload Screenshot",
      description: "Drag & drop your app screenshot. We support all common formats.",
      emoji: "📤"
    },
    {
      number: "02", 
      title: "Choose Template",
      description: "Pick from our gallery of stunning templates or start from scratch.",
      emoji: "🎨"
    },
    {
      number: "03",
      title: "Customize & Export",
      description: "Add text, adjust colors, then export all sizes in one click.",
      emoji: "✨"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-coral-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-teal-100/50 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section header */}
        <AnimatedContent className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold mb-4">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Three Simple Steps
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From screenshot to store-ready graphics in under 5 minutes.
          </p>
        </AnimatedContent>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-px bg-gradient-to-r from-coral-300 via-orange-300 to-teal-300" />
          
          {steps.map((step, index) => (
            <AnimatedContent key={index} delay={index * 0.15}>
              <div className="relative text-center group">
                {/* Number badge */}
                <motion.div 
                  className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-4xl relative z-10 group-hover:shadow-xl transition-shadow"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                >
                  {step.emoji}
                </motion.div>
                
                {/* Step number */}
                <div className="absolute -top-2 -right-2 md:right-auto md:left-1/2 md:translate-x-6 w-8 h-8 rounded-full bg-gradient-to-br from-coral-400 to-orange-400 text-white text-sm font-bold flex items-center justify-center shadow-md z-20">
                  {step.number.slice(-1)}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

// Supported Stores Section - Bold Visual Layout
function StoresSection() {
  const dimensions = [
    { 
      store: 'play',
      name: 'Phone', 
      size: '1080×1920', 
      aspect: 'portrait',
      color: 'from-emerald-400 to-teal-500'
    },
    { 
      store: 'play',
      name: '7" Tablet', 
      size: '1200×1920', 
      aspect: 'portrait-wide',
      color: 'from-teal-400 to-cyan-500'
    },
    { 
      store: 'play',
      name: '10" Tablet', 
      size: '1600×2560', 
      aspect: 'portrait-xl',
      color: 'from-cyan-400 to-blue-500'
    },
    { 
      store: 'play',
      name: 'Feature', 
      size: '1024×500', 
      aspect: 'landscape',
      color: 'from-emerald-500 to-green-600'
    },
    { 
      store: 'apple',
      name: 'iPhone 6.7"', 
      size: '1290×2796', 
      aspect: 'portrait-tall',
      color: 'from-slate-600 to-slate-800'
    },
    { 
      store: 'apple',
      name: 'iPhone 6.5"', 
      size: '1242×2688', 
      aspect: 'portrait',
      color: 'from-slate-500 to-slate-700'
    },
    { 
      store: 'apple',
      name: 'iPad 12.9"', 
      size: '2048×2732', 
      aspect: 'portrait-xl',
      color: 'from-slate-700 to-slate-900'
    },
    { 
      store: 'apple',
      name: 'App Icon', 
      size: '1024×1024', 
      aspect: 'square',
      color: 'from-slate-600 to-zinc-800'
    },
  ];

  const getAspectClass = (aspect: string) => {
    const aspects: Record<string, string> = {
      'portrait': 'w-8 h-14',
      'portrait-wide': 'w-10 h-14',
      'portrait-xl': 'w-12 h-16',
      'portrait-tall': 'w-7 h-16',
      'landscape': 'w-16 h-8',
      'square': 'w-10 h-10 rounded-xl',
    };
    return aspects[aspect] || 'w-8 h-14';
  };

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-slate-200/40 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header with asymmetric layout */}
        <div className="max-w-5xl mx-auto mb-20">
          <AnimatedContent>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
              <div className="lg:max-w-xl">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 text-sm font-semibold mb-6"
                >
                  <Layers className="w-4 h-4" />
                  Every Size You Need
                </motion.div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                  All Dimensions
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                    Covered
                  </span>
                </h2>
              </div>
              <p className="text-lg text-slate-600 lg:max-w-sm lg:text-right leading-relaxed">
                Export pixel-perfect graphics for every store requirement. 
                One design, all sizes — automatically.
              </p>
            </div>
          </AnimatedContent>
        </div>

        {/* Store sections with visual dimension cards */}
        <div className="space-y-16">
          {/* Google Play */}
          <AnimatedContent delay={0.1}>
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Play className="w-6 h-6 text-white fill-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Google Play Console</h3>
                  <p className="text-slate-500 text-sm">All required screenshot dimensions</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dimensions.filter(d => d.store === 'play').map((dim, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group cursor-pointer"
                  >
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300">
                      {/* Visual aspect ratio preview */}
                      <div className="flex justify-center mb-4">
                        <div className={`${getAspectClass(dim.aspect)} bg-gradient-to-br ${dim.color} rounded-lg shadow-lg group-hover:shadow-xl transition-shadow`} />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-slate-900 mb-1">{dim.name}</p>
                        <p className="text-sm text-slate-500 font-mono">{dim.size}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedContent>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            <span className="text-slate-400 text-sm font-medium">+</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          </div>

          {/* Apple App Store */}
          <AnimatedContent delay={0.2}>
            <div className="relative">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-lg shadow-slate-500/20">
                  <Apple className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Apple App Store</h3>
                  <p className="text-slate-500 text-sm">iPhone & iPad screenshot sizes</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dimensions.filter(d => d.store === 'apple').map((dim, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group cursor-pointer"
                  >
                    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-400 transition-all duration-300">
                      {/* Visual aspect ratio preview */}
                      <div className="flex justify-center mb-4">
                        <div className={`${getAspectClass(dim.aspect)} bg-gradient-to-br ${dim.color} rounded-lg shadow-lg group-hover:shadow-xl transition-shadow`} />
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-slate-900 mb-1">{dim.name}</p>
                        <p className="text-sm text-slate-500 font-mono">{dim.size}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedContent>
        </div>

        {/* Bottom CTA inline */}
        <AnimatedContent delay={0.4}>
          <div className="mt-16 text-center">
            <p className="text-slate-600 mb-4">
              Need a custom size? <span className="font-semibold text-slate-900">We support custom dimensions too.</span>
            </p>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

// CTA Section - Bold Split Layout with Device Preview
function CTASection() {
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

// FAQ Section - Distinctive Two-Column Layout
function FAQSection() {
  const faqs = [
    {
      question: "Is ScreenMaker really free?",
      answer: "Yes! ScreenMaker is completely free to use. We show non-intrusive ads to support the platform, but there are no hidden fees, no watermarks, and no export limits."
    },
    {
      question: "Do I need to create an account?",
      answer: "No account is required to start creating. You can jump right in and export your graphics immediately. Accounts are optional for saving projects."
    },
    {
      question: "What formats can I export?",
      answer: "We export high-quality PNG files at the exact dimensions required by Google Play Console and Apple App Store. You can also bulk export all sizes as a ZIP file."
    },
    {
      question: "Can I use my own branding?",
      answer: "Absolutely! You can customize colors, add your logo, change fonts, and make the templates match your brand identity."
    },
    {
      question: "Which devices are supported?",
      answer: "We support iPhone, iPad, Pixel, Galaxy, and generic Android devices. New device frames are added regularly to match the latest releases."
    },
    {
      question: "Can I save my projects?",
      answer: "Create a free account to save unlimited projects, access your work from any device, and build your template library over time."
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-coral-100/30 rounded-full blur-3xl" />
        <div className="absolute top-20 -right-20 w-60 h-60 bg-teal-100/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Two column layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column - Header + CTA */}
          <div className="lg:col-span-4">
            <AnimatedContent>
              <div className="lg:sticky lg:top-32">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-slate-100 to-slate-50 text-slate-600 text-sm font-semibold mb-6 border border-slate-200"
                >
                  <Sparkles className="w-4 h-4" />
                  Got Questions?
                </motion.div>
                
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                  Frequently
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coral-500 to-orange-500">
                    Asked
                  </span>
                </h2>
                
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  Everything you need to know about ScreenMaker. Can't find your answer?
                </p>

                {/* Contact CTA card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-coral-400 to-orange-500 flex items-center justify-center">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold">Need Help?</p>
                      <p className="text-sm text-slate-400">We're here for you</p>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
                    Contact Support
                  </button>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Right column - FAQ items */}
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <AnimatedContent key={index} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="group"
                  >
                    <details className="bg-slate-50 hover:bg-slate-100 rounded-2xl overflow-hidden transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                      <summary className="flex items-start gap-4 p-6 cursor-pointer list-none">
                        {/* Number indicator */}
                        <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-gradient-to-br from-coral-400 to-orange-400 text-white text-sm font-bold flex items-center justify-center group-hover:shadow-lg group-hover:shadow-coral-500/20 transition-shadow">
                          {(index + 1).toString().padStart(2, '0')}
                        </span>
                        
                        <div className="flex-1 flex items-center justify-between gap-4">
                          <span className="font-semibold text-lg text-slate-900 text-left">
                            {faq.question}
                          </span>
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-open:rotate-180 transition-transform">
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                          </div>
                        </div>
                      </summary>
                      <div className="px-6 pb-6 pl-20">
                        <p className="text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  </motion.div>
                </AnimatedContent>
              ))}
            </div>

            {/* Bottom note */}
            <AnimatedContent delay={0.5}>
              <div className="mt-12 p-6 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-2xl border border-teal-100">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 mb-1">Still have questions?</p>
                    <p className="text-slate-600 text-sm">
                      Join our community of 1,000+ developers. Get tips, share feedback, and help shape the future of ScreenMaker.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-coral-400 to-orange-400 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ScreenMaker</span>
          </div>
          
          <div className="flex items-center gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          
          <p className="text-sm">
            © {new Date().getFullYear()} ScreenMaker. Made with ❤️ for developers.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StoresSection />
      <CTASection />
      <FAQSection />
      <Footer />
    </main>
  );
}

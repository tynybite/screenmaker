'use client';

import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';
import { 
  Image as ImageIcon, 
  Download, 
  Palette, 
  Wand2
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

// Lightweight stagger container - CSS-friendly
const StaggerContainer = ({ 
  children, 
  className = '', 
  staggerDelay = 0.08 
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Simple stagger item - minimal calculations
const StaggerItem = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30 },
      visible: { 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } 
      }
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  
  // Parallax for decorative elements
  const orbY1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [30, -70]);
  const lineScale = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  
  const steps = [
    {
      number: "01",
      title: "Upload Screenshot",
      description: "Drag & drop your app screenshot. We support PNG, JPG, and WebP up to 10MB.",
      icon: ImageIcon,
      color: "from-coral-500 to-rose-500"
    },
    {
      number: "02", 
      title: "Choose Template",
      description: "Pick from 15+ stunning templates or start with a blank canvas and build your own.",
      icon: Palette,
      color: "from-orange-500 to-amber-500"
    },
    {
      number: "03",
      title: "Customize & Export",
      description: "Add text, adjust colors, then export all sizes for Play Console & App Store in one click.",
      icon: Download,
      color: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section 
      ref={containerRef}
      id="how-it-works"
      className="py-32 lg:py-48 bg-white relative overflow-hidden"
    >
      {/* Parallax background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          style={{ y: orbY1 }}
          className="absolute top-20 -right-20 w-[500px] h-[500px] bg-gradient-to-br from-coral-100/60 to-orange-100/40 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: orbY2 }}
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-gradient-to-tr from-teal-100/60 to-cyan-100/40 rounded-full blur-3xl"
        />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #64748b 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header with reveal animation */}
        <RevealOnScroll className="text-center mb-20">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-semibold mb-6"
          >
            <Wand2 className="w-4 h-4" />
            Simple Process
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
            Three Easy Steps
          </h2>
          
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            From screenshot to professional store graphics in under 5 minutes.
          </p>
        </RevealOnScroll>

        {/* Steps with stagger animation */}
        <div className="max-w-5xl mx-auto">
          <StaggerContainer className="relative" staggerDelay={0.2}>
            {/* Animated connecting line */}
            <motion.div 
              style={{ scaleX: lineScale }}
              className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-coral-300 via-orange-300 to-teal-300 -translate-y-1/2 rounded-full origin-left"
            />
            
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              {steps.map((step, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative text-center group cursor-pointer"
                  >
                    {/* Step circle with icon */}
                    <div className="relative inline-block mb-8">
                      <motion.div 
                        className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-shadow`}
                        whileHover={{ rotate: 5 }}
                      >
                        <step.icon className="w-10 h-10 text-white" />
                      </motion.div>
                      
                      {/* Step number badge */}
                      <motion.div 
                        className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.1, rotate: -10 }}
                      >
                        {step.number.slice(-1)}
                      </motion.div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-coral-600 transition-colors">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

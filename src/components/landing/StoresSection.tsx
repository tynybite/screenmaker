'use client';

import { motion } from 'framer-motion';
import { 
  Play, 
  Layers
} from 'lucide-react';
import AnimatedContent from '@/components/ui/AnimatedContent';
import { AppleLogo } from '@/components/ui/AppleLogo';

export default function StoresSection() {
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
                  <AppleLogo className="w-6 h-6 text-white" />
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

'use client';

import { motion } from 'framer-motion';
import { 
  Zap,
  Sparkles,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import AnimatedContent from '@/components/ui/AnimatedContent';

export default function FAQSection() {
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
                  Everything you need to know about ScreenMaker. Can&apos;t find your answer?
                </p>

                {/* Contact CTA card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-coral-400 to-orange-500 flex items-center justify-center">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold">Need Help?</p>
                      <p className="text-sm text-slate-400">We&apos;re here for you</p>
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

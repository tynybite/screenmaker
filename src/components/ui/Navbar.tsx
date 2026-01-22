"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  Smartphone, 
  Zap, 
  CreditCard, 
  Wand2, 
  Menu, 
  X, 
  Box,
  ArrowRight
} from "lucide-react";
import { AppleLogo } from "@/components/ui/AppleLogo";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("");
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Products", href: "#products", icon: Box },
    { name: "Features", href: "#features", icon: Zap },
    { name: "Pricing", href: "#pricing", icon: CreditCard },
    { name: "How it Works", href: "#how-it-works", icon: Wand2 },
  ];

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto"
        >
          <div className={`
             flex items-center gap-2 p-2 rounded-2xl border transition-all duration-500
             ${isScrolled 
               ? "bg-slate-900/80 border-slate-700/50 backdrop-blur-xl shadow-2xl shadow-black/40" 
               : "bg-white/5 border-white/10 backdrop-blur-md shadow-lg"}
          `}>
            
            {/* Logo - Compact */}
            <Link href="/" className="md:mr-2 relative group">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg group-hover:shadow-indigo-500/40 transition-shadow duration-300">
                <Smartphone className="w-5 h-5" />
              </div>
            </Link>

            {/* Desktop Dock */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeTab === link.name;
                const isHovered = hoveredTab === link.name;
                
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setHoveredTab(link.name)}
                    onMouseLeave={() => setHoveredTab(null)}
                    onClick={() => setActiveTab(link.name)}
                    className="relative flex items-center h-10 px-3 rounded-lg overflow-hidden group"
                  >
                    {/* Hover Background */}
                    {isHovered && (
                      <motion.div
                        layoutId="navHeader"
                        className="absolute inset-0 bg-white/10 rounded-lg z-0"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                    
                    <div className="relative z-10 flex items-center gap-2">
                       <link.icon className={`w-4 h-4 transition-colors duration-200 ${isHovered || isActive ? "text-white" : "text-slate-400"}`} />
                       <AnimatePresence>
                         {(isHovered || isActive) && (
                           <motion.span
                             initial={{ width: 0, opacity: 0 }}
                             animate={{ width: "auto", opacity: 1 }}
                             exit={{ width: 0, opacity: 0 }}
                             transition={{ duration: 0.2 }}
                             className="text-sm font-medium whitespace-nowrap text-white overflow-hidden"
                           >
                             {link.name}
                           </motion.span>
                         )}
                       </AnimatePresence>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-white/10 mx-1" />

            {/* Download CTA */}
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white text-slate-900 rounded-lg font-bold text-xs uppercase tracking-wide hover:bg-slate-200 transition-colors shadow-lg shadow-white/5">
              <span>Download</span>
              <AppleLogo className="w-3 h-3" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.nav>
      </div>

       {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-24 z-40 bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 shadow-2xl md:hidden flex flex-col gap-2 pointer-events-auto"
          >
             {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all flex justify-between items-center group"
              >
                 <div className="flex items-center gap-3">
                   <link.icon className="w-5 h-5 text-indigo-500" />
                   <span>{link.name}</span>
                 </div>
                 <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
              </Link>
            ))}
            <div className="h-px bg-slate-800 my-2" />
             <button className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors">
                <span>Download App</span>
                <AppleLogo className="w-4 h-4" />
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

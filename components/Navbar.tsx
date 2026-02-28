'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

const services = [
  { name: 'Home Care', href: '/services/home-care' },
  { name: 'Respite Services', href: '/services/respite' },
  { name: 'Adult Day Services', href: '/services/adult-day' },
  { name: 'Vocational Rehabilitation', href: '/services/vocational-rehab' },
  { name: 'Community Group Activities', href: '/services/community-group' },
  { name: 'Horse & Animal Interactions', href: '/services/animal-therapy' },
  { name: 'Nurse Services', href: '/services/nurse-services' },
  { name: 'Transportation', href: '/services/transportation' },
];

const youthPrograms = [
  { name: 'CANS Assessment', href: '/services/cans-assessment' },
  { name: 'Group Home Services', href: '/services/group-home' },
  { name: 'Emergency Respite Placement', href: '/services/emergency-respite' },
  { name: 'Staff Training (CPI & PFS)', href: '/services/staff-training' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
            R
          </div>
          <div className="flex flex-col leading-tight">
            <span className={cn("font-display text-xl font-bold", scrolled ? "text-slate-900" : "text-white")}>Reliance</span>
            <span className={cn("text-[10px] uppercase tracking-widest font-semibold", scrolled ? "text-primary" : "text-white/80")}>Care Solutions</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/" className={cn("font-medium hover:text-primary transition-colors", scrolled ? "text-slate-700" : "text-white")}>Home</Link>
          <Link href="/about" className={cn("font-medium hover:text-primary transition-colors", scrolled ? "text-slate-700" : "text-white")}>About</Link>
          
          {/* Services Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={cn("flex items-center gap-1 font-medium hover:text-primary transition-colors", scrolled ? "text-slate-700" : "text-white")}>
              Services <ChevronDown className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {activeDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl border border-slate-100 p-4 mt-2"
                >
                  <div className="grid gap-2">
                    {services.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-primary transition-colors text-sm font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Youth Programs Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setActiveDropdown('youth')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className={cn("flex items-center gap-1 font-medium hover:text-primary transition-colors", scrolled ? "text-slate-700" : "text-white")}>
              Youth Programs <ChevronDown className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {activeDropdown === 'youth' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl border border-slate-100 p-4 mt-2"
                >
                  <div className="grid gap-2">
                    {youthPrograms.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-primary transition-colors text-sm font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/locations" className={cn("font-medium hover:text-primary transition-colors", scrolled ? "text-slate-700" : "text-white")}>Locations</Link>
          <Link href="/careers" className={cn("font-medium hover:text-primary transition-colors", scrolled ? "text-slate-700" : "text-white")}>Careers</Link>
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:419-555-0123" className={cn("flex items-center gap-2 font-bold", scrolled ? "text-primary" : "text-white")}>
            <Phone className="w-4 h-4" />
            <span>(419) 555-0123</span>
          </a>
          <Link href="/intake" className="btn-secondary px-6 py-2 text-sm">
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={cn("lg:hidden p-2 rounded-lg", scrolled ? "text-slate-900" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-semibold text-slate-900">Home</Link>
              <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-semibold text-slate-900">About</Link>
              
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-widest font-bold text-slate-400">Services</span>
                {services.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="text-slate-700 font-medium pl-4 border-l-2 border-slate-100">
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-widest font-bold text-slate-400">Youth Programs</span>
                {youthPrograms.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="text-slate-700 font-medium pl-4 border-l-2 border-slate-100">
                    {item.name}
                  </Link>
                ))}
              </div>

              <Link href="/locations" onClick={() => setIsOpen(false)} className="text-lg font-semibold text-slate-900">Locations</Link>
              <Link href="/careers" onClick={() => setIsOpen(false)} className="text-lg font-semibold text-slate-900">Careers</Link>
              
              <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                <a href="tel:419-555-0123" onClick={() => setIsOpen(false)} className="flex items-center gap-2 font-bold text-primary text-xl">
                  <Phone className="w-5 h-5" />
                  <span>(419) 555-0123</span>
                </a>
                <Link href="/intake" onClick={() => setIsOpen(false)} className="btn-secondary w-full">
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

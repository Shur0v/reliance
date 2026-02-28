'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xl font-bold">Reliance</span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-primary">Care Solutions</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing compassionate, high-quality care and support services to families and individuals across Northwest Ohio. Our mission is to enhance quality of life through dedicated service.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-slate-400 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Our Agency</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/youth-programs" className="hover:text-primary transition-colors">Youth Programs</Link></li>
              <li><Link href="/careers" className="hover:text-primary transition-colors">Join Our Team</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition-colors">Family Resources</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">Our Services</h4>
            <ul className="flex flex-col gap-4 text-slate-400 text-sm">
              <li><Link href="/services/home-care" className="hover:text-primary transition-colors">Home Care Support</Link></li>
              <li><Link href="/services/respite" className="hover:text-primary transition-colors">Respite Care</Link></li>
              <li><Link href="/services/adult-day" className="hover:text-primary transition-colors">Adult Day Services</Link></li>
              <li><Link href="/services/vocational-rehab" className="hover:text-primary transition-colors">Vocational Rehab</Link></li>
              <li><Link href="/services/animal-therapy" className="hover:text-primary transition-colors">Animal Therapy</Link></li>
              <li><Link href="/services/transportation" className="hover:text-primary transition-colors">Transportation</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6">Get In Touch</h4>
            <ul className="flex flex-col gap-6 text-slate-400 text-sm">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Care Street, Suite 100<br />Toledo, OH 43604</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:419-555-0123" className="hover:text-primary transition-colors">(419) 555-0123</a>
              </li>
            </ul>
            
            <div className="mt-10">
              <h4 className="font-display text-sm font-bold mb-4 uppercase tracking-widest text-slate-500">Newsletter</h4>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none w-full"
                />
                <button className="bg-primary hover:bg-primary-dark p-2 rounded-lg transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Reliance Care Solutions. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

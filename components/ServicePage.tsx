'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  Heart, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Users,
  HelpCircle
} from 'lucide-react';

interface ServicePageProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
  whoItIsFor: string;
  faqs: { q: string; a: string }[];
  icon: any;
}

export default function ServicePage({
  title,
  subtitle,
  description,
  image,
  benefits,
  whoItIsFor,
  faqs,
  icon: Icon
}: ServicePageProps) {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-slate-50 py-20">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Icon className="w-8 h-8" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                {title}
              </h1>
              <p className="text-xl text-primary font-semibold mb-6">{subtitle}</p>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                {description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/intake" className="btn-secondary">
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <span className="font-bold text-slate-900">Certified Care</span>
                </div>
                <p className="text-sm text-slate-500">Our services are fully certified and meet all state regulatory standards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Who This Service Is For</h2>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                {whoItIsFor}
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-8">Key Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="font-medium text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <h4 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-primary" />
                      {faq.q}
                    </h4>
                    <p className="text-slate-600 leading-relaxed pl-8">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-primary p-10 rounded-3xl text-white shadow-xl">
                <h3 className="text-2xl font-bold mb-6">Need Immediate Assistance?</h3>
                <p className="text-white/80 mb-8 leading-relaxed">
                  Our team is available 24/7 to answer your questions and help you find the right care solution.
                </p>
                <a href="tel:419-555-0123" className="flex items-center gap-3 text-2xl font-bold mb-8 hover:text-secondary transition-colors">
                  (419) 555-0123
                </a>
                <Link href="/contact" className="btn-secondary w-full">
                  Send a Message
                </Link>
              </div>

              <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Other Services</h3>
                <ul className="space-y-4">
                  <li>
                    <Link href="/services/home-care" className="flex items-center justify-between group text-slate-600 hover:text-primary transition-colors">
                      <span>Home Care</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/adult-day" className="flex items-center justify-between group text-slate-600 hover:text-primary transition-colors">
                      <span>Adult Day Services</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/transportation" className="flex items-center justify-between group text-slate-600 hover:text-primary transition-colors">
                      <span>Transportation</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="section-padding text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to get started?</h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Take the first step towards better care. Our intake process is simple and designed to get you the support you need quickly.
          </p>
          <Link href="/intake" className="btn-secondary px-12 py-4 text-lg">
            Start Intake Form
          </Link>
        </div>
      </section>
    </div>
  );
}

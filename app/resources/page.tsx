'use client';

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { FileText, ExternalLink, HelpCircle, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const resourceCategories = [
  {
    title: 'Family Guides',
    icon: BookOpen,
    resources: [
      { name: 'Understanding Home Care Options', href: '#' },
      { name: 'Preparing for Your First Assessment', href: '#' },
      { name: 'Supporting a Child with Special Needs', href: '#' },
      { name: 'Caregiver Self-Care Guide', href: '#' }
    ]
  },
  {
    title: 'State Resources',
    icon: ExternalLink,
    resources: [
      { name: 'Ohio Department of Developmental Disabilities (DODD)', href: 'https://dodd.ohio.gov' },
      { name: 'Ohio Department of Job and Family Services (ODJFS)', href: 'https://jfs.ohio.gov' },
      { name: 'Opportunities for Ohioans with Disabilities (OOD)', href: 'https://ood.ohio.gov' },
      { name: 'Area Office on Aging of Northwestern Ohio', href: 'https://areaofficeonaging.com' }
    ]
  },
  {
    title: 'Forms & Documents',
    icon: FileText,
    resources: [
      { name: 'Client Rights & Responsibilities', href: '#' },
      { name: 'Privacy Policy (HIPAA)', href: '#' },
      { name: 'Intake Checklist', href: '#' },
      { name: 'Transportation Request Form', href: '#' }
    ]
  }
];

const faqs = [
  {
    q: "What areas do you serve?",
    a: "We serve most of Northwest Ohio, including Lucas, Wood, Fulton, Ottawa, Sandusky, Henry, Hancock, and Defiance counties."
  },
  {
    q: "How do I pay for services?",
    a: "We accept various payment methods, including Medicaid waivers (Individual Options, Level One, SELF), private pay, and some private insurance plans."
  },
  {
    q: "Are your staff background checked?",
    a: "Yes, all staff members undergo thorough background checks, drug screening, and reference verification before joining our team."
  },
  {
    q: "Do you provide 24/7 care?",
    a: "Yes, we offer 24/7 support for many of our programs, including residential services and on-call nursing support."
  }
];

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader 
        title="Resources & Support" 
        subtitle="Helpful information, guides, and links to support you and your family on your care journey."
        image="https://picsum.photos/seed/resources/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {resourceCategories.map((category, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-3xl border border-slate-100 flex flex-col h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
                  <category.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-8">{category.title}</h3>
                <ul className="space-y-4 flex-grow">
                  {category.resources.map((res, i) => (
                    <li key={i}>
                      <a 
                        href={res.href} 
                        target={res.href.startsWith('http') ? '_blank' : '_self'}
                        className="flex items-center justify-between group text-slate-600 hover:text-primary transition-colors py-2 border-b border-slate-200"
                      >
                        <span className="font-medium">{res.name}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 flex items-center justify-center gap-3">
              <HelpCircle className="w-10 h-10 text-primary" />
              Common Questions
            </h2>
            <p className="text-lg text-slate-600">
              Find quick answers to some of the most frequently asked questions about our services and process.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <h4 className="text-xl font-bold text-slate-900 mb-4">{faq.q}</h4>
                <p className="text-lg text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white">
        <div className="section-padding text-center">
          <h2 className="text-4xl font-bold mb-8">Still Have Questions?</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Our team is always happy to help. Contact us directly for personalized assistance and information.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="btn-secondary px-12 py-4 text-lg">
              Contact Us
            </Link>
            <a href="tel:419-555-0123" className="btn-outline border-white text-white hover:bg-white hover:text-slate-900 text-lg px-12 py-4">
              Call (419) 555-0123
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

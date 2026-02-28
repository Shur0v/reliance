'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  Heart, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Star,
  Home,
  Baby,
  Coffee,
  Truck,
  Briefcase,
  Building2,
  Stethoscope,
  PawPrint
} from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';

const services = [
  {
    title: 'Home Care',
    description: 'Personalized support in the comfort of your own home, helping you maintain independence.',
    icon: Home,
    href: '/services/home-care'
  },
  {
    title: 'Youth Services',
    description: 'Comprehensive support programs for children and adolescents facing unique challenges.',
    icon: Baby,
    href: '/youth-programs'
  },
  {
    title: 'Respite Services',
    description: 'Giving primary caregivers a much-needed break while ensuring loved ones receive expert care.',
    icon: Heart,
    href: '/services/respite'
  },
  {
    title: 'Adult Day Services',
    description: 'Engaging daytime programs that promote socialization and wellness for adults.',
    icon: Coffee,
    href: '/services/adult-day'
  },
  {
    title: 'Transportation',
    description: 'Safe and reliable non-medical transportation for medical appointments and daily needs.',
    icon: Truck,
    href: '/services/transportation'
  },
  {
    title: 'Vocational Rehab',
    description: 'Empowering individuals with disabilities to achieve their career goals through training.',
    icon: Briefcase,
    href: '/services/vocational-rehab'
  },
  {
    title: 'Group Home Services',
    description: 'Safe, supportive residential environments for children requiring specialized care.',
    icon: Building2,
    href: '/services/group-home'
  },
  {
    title: 'Emergency Respite',
    description: 'Immediate, short-term care solutions for families in crisis situations.',
    icon: Clock,
    href: '/services/emergency-respite'
  }
];

const stats = [
  { label: 'Counties Served', value: '12+', icon: MapPin },
  { label: 'Years of Service', value: '15+', icon: Clock },
  { label: 'Families Supported', value: '2,500+', icon: Heart },
  { label: 'Staff Training', value: 'Certified', icon: ShieldCheck },
];

const testimonials = [
  {
    quote: "Reliance has been a godsend for our family. Their caregivers are professional, kind, and truly care about my mother's well-being.",
    author: "Sarah J.",
    location: "Toledo, OH",
    rating: 5
  },
  {
    quote: "The youth programs at Reliance changed my son's life. The animal therapy sessions are his favorite part of the week.",
    author: "Michael R.",
    location: "Maumee, OH",
    rating: 5
  },
  {
    quote: "I can always count on their transportation services. They are punctual, safe, and very helpful with my mobility needs.",
    author: "Linda K.",
    location: "Perrysburg, OH",
    rating: 5
  }
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/caregiving/1920/1080"
            alt="Compassionate Caregiving"
            fill
            className="object-cover brightness-[0.4]"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent" />
        </div>

        <div className="section-padding relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary font-bold text-xs uppercase tracking-widest mb-6">
                Trusted Care in Northwest Ohio
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
                Compassionate Care You Can <span className="text-secondary">Trust.</span>
              </h1>
              <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl">
                Providing reliable home care, youth programs, and specialized support services to enhance the quality of life for families across Northwest Ohio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/intake" className="btn-secondary text-lg px-10">
                  Get Started <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-slate-900 text-lg px-10">
                  Contact Us
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 flex flex-wrap gap-8 items-center"
            >
              <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>DODD Certified</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>ODJFS Approved</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>CPI & PFS Trained</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-slate-50 py-24">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Comprehensive Services</h2>
            <p className="text-lg text-slate-600">
              We offer a wide range of support services tailored to meet the unique needs of individuals and families in our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/services" className="btn-primary">
              View All Services <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/trust/800/1000"
                  alt="Our Team"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-3xl text-white shadow-xl hidden md:block max-w-xs">
                <p className="text-2xl font-bold mb-2">24/7 Support</p>
                <p className="text-sm text-white/80">We are always here when you need us most, providing round-the-clock care and emergency assistance.</p>
              </div>
            </div>

            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Why Choose Reliance</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Excellence in Care, Rooted in Community.</h2>
              
              <div className="space-y-8">
                {[
                  {
                    title: 'Highly Trained Staff',
                    desc: 'Our team undergoes rigorous CPI and PFS training to ensure the highest standards of safety and care.',
                    icon: ShieldCheck
                  },
                  {
                    title: 'Personalized Approach',
                    desc: 'We create custom care plans that respect the individual needs and preferences of every client.',
                    icon: Users
                  },
                  {
                    title: 'Community Focused',
                    desc: 'As a local agency, we are deeply committed to serving our neighbors across Northwest Ohio.',
                    icon: Building2
                  },
                  {
                    title: 'Compassionate Heart',
                    desc: 'We treat every client like family, bringing warmth and empathy to everything we do.',
                    icon: Heart
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-primary py-20 text-white">
        <div className="section-padding">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-6">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">{stat.value}</div>
                <div className="text-white/70 font-medium uppercase tracking-widest text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Youth Program Highlight */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="section-padding relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Youth Programs</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Specialized Support for the Next Generation.</h2>
              <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                Our youth programs are designed to provide a safe, nurturing environment for children and adolescents. From CANS assessments to emergency respite, we offer comprehensive care tailored to young people.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  'CANS Assessments',
                  'Emergency Respite',
                  'Group Home Services',
                  'Animal Therapy',
                  'Community Outings',
                  'Skill Building'
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/youth-programs" className="btn-secondary">
                Explore Youth Programs <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden aspect-square shadow-xl">
                  <Image src="https://picsum.photos/seed/youth1/400/400" alt="Youth Program" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                  <Image src="https://picsum.photos/seed/animal/400/533" alt="Animal Therapy" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                  <Image src="https://picsum.photos/seed/youth2/400/533" alt="Youth Support" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-square shadow-xl">
                  <Image src="https://picsum.photos/seed/youth3/400/400" alt="Community Outing" fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">What Families Are Saying</h2>
            <p className="text-lg text-slate-600">
              The trust of our community is our greatest achievement. Here is what some of our clients have to say about their experience with Reliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-8 leading-relaxed">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    {t.author[0]}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{t.author}</div>
                    <div className="text-sm text-slate-500">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/cta/1920/600"
            alt="Contact Us"
            fill
            className="object-cover brightness-[0.3]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="section-padding relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to Start Your Journey With Us?</h2>
            <p className="text-xl text-white/80 mb-12 leading-relaxed">
              Our team is ready to provide the support and care your family deserves. Contact us today to learn more about our services or start the intake process.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/intake" className="btn-secondary text-lg px-12 py-4">
                Start Intake Form
              </Link>
              <a href="tel:419-555-0123" className="btn-outline border-white text-white hover:bg-white hover:text-slate-900 text-lg px-12 py-4">
                Call (419) 555-0123
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

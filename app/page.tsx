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
  PawPrint,
  ClipboardCheck,
  FileText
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

      {/* Core Values Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Foundation</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Values That Drive Us</h2>
            <p className="text-lg text-slate-600">
              Our core values are the heartbeat of Reliance Care Solutions, guiding every interaction and decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Integrity',
                desc: 'We uphold the highest ethical standards, ensuring transparency and honesty in all our care services.',
                icon: ShieldCheck,
                color: 'bg-blue-500'
              },
              {
                title: 'Respect',
                desc: 'We honor the dignity and individuality of every person we serve, fostering an environment of mutual respect.',
                icon: Heart,
                color: 'bg-rose-500'
              },
              {
                title: 'Excellence',
                desc: 'We strive for superior quality in everything we do, from staff training to daily care delivery.',
                icon: Star,
                color: 'bg-amber-500'
              },
              {
                title: 'Empathy',
                desc: 'We approach every situation with a deep understanding and compassion for the families we support.',
                icon: Users,
                color: 'bg-emerald-500'
              }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-14 h-14 ${value.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-slate-200`}>
                  <value.icon className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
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

      {/* Our Process Section */}
      <section className="py-24 bg-slate-50">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">How It Works</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Your Path to Quality Care</h2>
            <p className="text-lg text-slate-600">
              We&apos;ve simplified our process to ensure you get the support you need without the stress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
            
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                desc: 'Contact us for a free, no-obligation discussion about your unique needs and goals.',
                icon: Coffee
              },
              {
                step: '02',
                title: 'Needs Assessment',
                desc: 'Our experts conduct a thorough assessment to determine the best level of care.',
                icon: ClipboardCheck
              },
              {
                step: '03',
                title: 'Custom Care Plan',
                desc: 'We develop a personalized strategy tailored to your specific requirements.',
                icon: FileText
              },
              {
                step: '04',
                title: 'Care Matching',
                desc: 'We match you with the perfect caregiver or program to ensure long-term success.',
                icon: Heart
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-primary/20">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Caregiver Spotlight / Commitment to Quality */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Commitment</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Caregivers Who Treat You Like Family.</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                At Reliance Care Solutions, we don&apos;t just hire staff; we recruit compassionate individuals who are dedicated to making a difference. Every team member undergoes continuous training to stay at the forefront of care standards.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary shrink-0 mt-1">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Rigorous Background Checks</h5>
                    <p className="text-slate-500 text-sm">Every employee passes extensive state and federal background screenings.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary shrink-0 mt-1">
                    <Star className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Ongoing Specialized Training</h5>
                    <p className="text-slate-500 text-sm">Mandatory CPI, PFS, and first-aid certifications for all direct care staff.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary shrink-0 mt-1">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Empathy-First Philosophy</h5>
                    <p className="text-slate-500 text-sm">We prioritize emotional intelligence and compassion in our hiring process.</p>
                  </div>
                </div>
              </div>

              <Link href="/careers" className="btn-primary">
                Join Our Team <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl rotate-2">
                <Image
                  src="https://picsum.photos/seed/caregiver-spotlight/800/1000"
                  alt="Our Caregivers"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute top-10 -left-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 -rotate-6 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden relative">
                        <Image src={`https://picsum.photos/seed/face${i}/100/100`} alt="Staff" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <div className="font-bold text-slate-900">150+ Experts</div>
                    <div className="text-slate-500">Ready to help</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Map / List */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>
        
        <div className="section-padding relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Serving Northwest Ohio</h2>
            <p className="text-lg text-slate-400">
              Our reach extends across 12+ counties, bringing quality care to your doorstep.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Lucas County', 'Wood County', 'Fulton County', 'Ottawa County', 
              'Sandusky County', 'Hancock County', 'Henry County', 'Defiance County',
              'Williams County', 'Seneca County', 'Putnam County', 'Paulding County'
            ].map((county) => (
              <div key={county} className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-primary/20 hover:border-primary/50 transition-all cursor-default">
                <MapPin className="w-6 h-6 text-primary mx-auto mb-3" />
                <span className="font-semibold">{county}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white/5 rounded-[40px] p-12 border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">Don&apos;t See Your Area?</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  We are constantly expanding our service footprint. If you are located near these counties, please reach out to see if we can accommodate your needs.
                </p>
                <Link href="/locations" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                  View Full Location Details <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                <Image 
                  src="https://picsum.photos/seed/ohio-map/800/450" 
                  alt="Service Area Map" 
                  fill 
                  className="object-cover grayscale brightness-50" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full animate-ping absolute" />
                  <div className="w-4 h-4 bg-primary rounded-full relative z-10 shadow-[0_0_20px_rgba(var(--primary),0.8)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations & Compliance */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="section-padding">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3 grayscale">
              <ShieldCheck className="w-10 h-10 text-slate-400" />
              <div className="text-sm font-bold text-slate-900 leading-tight">DODD<br/>CERTIFIED</div>
            </div>
            <div className="flex items-center gap-3 grayscale">
              <ShieldCheck className="w-10 h-10 text-slate-400" />
              <div className="text-sm font-bold text-slate-900 leading-tight">ODJFS<br/>APPROVED</div>
            </div>
            <div className="flex items-center gap-3 grayscale">
              <ShieldCheck className="w-10 h-10 text-slate-400" />
              <div className="text-sm font-bold text-slate-900 leading-tight">CPI<br/>TRAINED</div>
            </div>
            <div className="flex items-center gap-3 grayscale">
              <ShieldCheck className="w-10 h-10 text-slate-400" />
              <div className="text-sm font-bold text-slate-900 leading-tight">PFS<br/>COMPLIANT</div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance & Funding Section */}
      <section className="py-24 bg-slate-50">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Funding & Support</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Accessible Care for Every Family.</h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                We believe that quality care should be accessible to everyone. Reliance Care Solutions works with a variety of funding sources and insurance providers to ensure your loved ones get the support they need.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: 'Medicaid Waivers', desc: 'We accept Level 1, SELF, and I/O waivers for comprehensive support.' },
                  { title: 'County Board Funding', desc: 'Direct partnerships with local County Boards of DD.' },
                  { title: 'Private Pay', desc: 'Flexible private payment options for personalized care plans.' },
                  { title: 'Managed Care', desc: 'Working with major managed care organizations in Ohio.' }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-primary mb-4" />
                    <h5 className="font-bold text-slate-900 mb-2">{item.title}</h5>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-[3rem] overflow-hidden aspect-square shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/funding/800/800"
                  alt="Supportive Care"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                <div className="text-primary font-bold text-xl mb-1">100% Compliant</div>
                <div className="text-slate-500 text-sm">With all state billing standards</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact / Related Image Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="section-padding">
          <div className="relative rounded-[4rem] overflow-hidden bg-slate-900 text-white min-h-[600px] flex items-center">
            <Image
              src="https://picsum.photos/seed/community-care/1920/1080"
              alt="Community Impact"
              fill
              className="object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 p-12 md:p-24 max-w-4xl">
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-6 block">Our Impact</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Building a Stronger, More Caring Community.</h2>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                Beyond individual care, Reliance is committed to the overall well-being of Northwest Ohio. We participate in local events, support community initiatives, and advocate for the rights and dignity of those with developmental disabilities.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                  <Users className="w-5 h-5 text-secondary" />
                  <span className="font-bold">Local Advocacy</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                  <Heart className="w-5 h-5 text-secondary" />
                  <span className="font-bold">Family Support Groups</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                  <Star className="w-5 h-5 text-secondary" />
                  <span className="font-bold">Community Events</span>
                </div>
              </div>
            </div>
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

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Common Questions</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
              <p className="text-lg text-slate-600">
                Find answers to common questions about our services, funding, and care process.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: 'How do I begin services with Reliance Care Solutions?',
                  a: 'Starting is easy! You can fill out our online intake form, call our office directly, or have your County Board Service and Support Administrator (SSA) send us a referral. We will then schedule an initial consultation to discuss your needs.'
                },
                {
                  q: 'What types of funding do you accept?',
                  a: 'We primarily work with Medicaid Waivers (Individual Options, Level 1, and SELF). We also accept County Board funding and private pay options. Our team can help you navigate the billing and funding process.'
                },
                {
                  q: 'Are your caregivers background checked and trained?',
                  a: 'Yes, absolutely. All staff undergo rigorous background checks (state and federal) and are required to complete mandatory training in CPI (Crisis Prevention Institute), PFS (Person-Centered Planning), First Aid/CPR, and more.'
                },
                {
                  q: 'What areas of Ohio do you serve?',
                  a: 'We serve Northwest Ohio, including Lucas, Wood, Fulton, Ottawa, Sandusky, Hancock, Henry, Defiance, Williams, Seneca, Putnam, and Paulding counties.'
                },
                {
                  q: 'Do you provide transportation for medical appointments?',
                  a: 'Yes, we provide safe and reliable non-medical transportation for medical appointments, community outings, and daily errands as part of our comprehensive care plans.'
                }
              ].map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                  <div className="p-6 md:p-8">
                    <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                      <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-sm shrink-0">Q</span>
                      {faq.q}
                    </h4>
                    <div className="flex gap-3">
                      <span className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary text-sm shrink-0">A</span>
                      <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 mb-6">Still have questions?</p>
              <Link href="/resources" className="btn-outline">
                Visit Our Resource Center <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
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

'use client';

import React from 'react';
import PageHeader from '@/components/PageHeader';
import ServiceCard from '@/components/ServiceCard';
import { 
  Home, 
  Heart, 
  Coffee, 
  Briefcase, 
  Users, 
  PawPrint, 
  Stethoscope, 
  Truck,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const allServices = [
  {
    title: 'Home Care Support',
    description: 'Personalized assistance with daily living activities in the comfort of your home.',
    icon: Home,
    href: '/services/home-care'
  },
  {
    title: 'Respite Services',
    description: 'Temporary relief for primary caregivers, ensuring loved ones receive expert care.',
    icon: Heart,
    href: '/services/respite'
  },
  {
    title: 'Adult Day Services',
    description: 'Engaging daytime programs promoting socialization and wellness for adults.',
    icon: Coffee,
    href: '/services/adult-day'
  },
  {
    title: 'Vocational Rehab',
    description: 'Empowering individuals with disabilities to achieve professional independence.',
    icon: Briefcase,
    href: '/services/vocational-rehab'
  },
  {
    title: 'Community Activities',
    description: 'Group outings designed to build life skills and social connections.',
    icon: Users,
    href: '/services/community-group'
  },
  {
    title: 'Animal Therapy',
    description: 'Therapeutic interactions with animals for emotional and physical growth.',
    icon: PawPrint,
    href: '/services/animal-therapy'
  },
  {
    title: 'Nurse Services',
    description: 'Professional on-call medical support and health monitoring.',
    icon: Stethoscope,
    href: '/services/nurse-services'
  },
  {
    title: 'Transportation',
    description: 'Safe and reliable non-medical transportation for daily needs.',
    icon: Truck,
    href: '/services/transportation'
  }
];

export default function ServicesPage() {
  return (
    <div>
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive care and support solutions tailored to meet the unique needs of every individual and family."
        image="https://picsum.photos/seed/services/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {allServices.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Specialized Youth Programs</h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                In addition to our general care services, we offer a dedicated suite of programs specifically designed for children and adolescents.
              </p>
              <Link href="/youth-programs" className="btn-primary">
                Explore Youth Programs <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'CANS Assessment', href: '/services/cans-assessment' },
                { title: 'Group Home Services', href: '/services/group-home' },
                { title: 'Emergency Respite', href: '/services/emergency-respite' },
                { title: 'Staff Training', href: '/services/staff-training' }
              ].map((item) => (
                <Link 
                  key={item.title} 
                  href={item.href}
                  className="p-8 bg-white rounded-2xl border border-slate-200 hover:border-primary hover:shadow-lg transition-all group"
                >
                  <h4 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{item.title}</h4>
                  <div className="mt-4 flex items-center gap-2 text-primary text-sm font-bold">
                    Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="section-padding text-center">
          <h2 className="text-4xl font-bold mb-8">Not Sure Which Service is Right for You?</h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Our intake specialists are here to help you navigate our options and find the perfect care solution for your family.
          </p>
          <Link href="/intake" className="btn-secondary px-12 py-4 text-lg">
            Start Your Assessment
          </Link>
        </div>
      </section>
    </div>
  );
}

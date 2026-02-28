'use client';

import React from 'react';
import PageHeader from '@/components/PageHeader';
import ServiceCard from '@/components/ServiceCard';
import { Baby, ClipboardCheck, Building2, Clock, PawPrint, Users, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const youthServices = [
  {
    title: 'CANS Assessment',
    description: 'Certified assessments to determine the specific needs and strengths of children and adolescents.',
    icon: ClipboardCheck,
    href: '/services/cans-assessment'
  },
  {
    title: 'Group Home Services',
    description: 'Safe, supportive residential environments for youth requiring specialized care.',
    icon: Building2,
    href: '/services/group-home'
  },
  {
    title: 'Emergency Respite',
    description: 'Immediate, short-term placement for children during family crises.',
    icon: Clock,
    href: '/services/emergency-respite'
  },
  {
    title: 'Animal Therapy',
    description: 'Therapeutic interactions with horses and other animals to promote emotional growth.',
    icon: PawPrint,
    href: '/services/animal-therapy'
  },
  {
    title: 'Community Activities',
    description: 'Engaging group outings that promote social skills and community integration.',
    icon: Users,
    href: '/services/community-group'
  },
  {
    title: 'Respite Care',
    description: 'Temporary relief for parents and guardians of children with special needs.',
    icon: Heart,
    href: '/services/respite'
  }
];

export default function YouthProgramsPage() {
  return (
    <div>
      <PageHeader 
        title="Youth Programs" 
        subtitle="Empowering children and adolescents through specialized support, therapeutic activities, and safe residential care."
        image="https://picsum.photos/seed/youth/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">A Nurturing Environment for Growth</h2>
            <p className="text-lg text-slate-600">
              Our youth programs are designed to meet children where they are, providing the specific support they need to thrive, develop life skills, and build confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {youthServices.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-4 block">Our Approach</span>
              <h2 className="text-4xl font-bold mb-8">Trauma-Informed, Person-Centered Care.</h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                We understand that many of the youth in our care have faced significant challenges. Our approach is rooted in trauma-informed care principles, ensuring that every child feels safe, heard, and supported.
              </p>
              <div className="space-y-6">
                {[
                  {
                    title: 'Safety First',
                    desc: 'We prioritize physical and emotional safety in all our residential and community programs.'
                  },
                  {
                    title: 'Strength-Based',
                    desc: 'We focus on identifying and building upon each child\'s unique strengths and talents.'
                  },
                  {
                    title: 'Family-Focused',
                    desc: 'We work closely with families and guardians to ensure consistency and support.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://picsum.photos/seed/youthcare/800/1000"
                alt="Youth Support"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-8">Have Questions About Our Youth Programs?</h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            Our team is here to help you navigate the options and find the best support for your child or adolescent.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="btn-primary px-12 py-4 text-lg">
              Contact Our Youth Team
            </Link>
            <Link href="/intake" className="btn-secondary px-12 py-4 text-lg">
              Start Intake Process
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

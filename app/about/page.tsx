'use client';

import React from 'react';
import PageHeader from '@/components/PageHeader';
import Image from 'next/image';
import { Heart, ShieldCheck, Users, Target, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <PageHeader 
        title="About Reliance Care Solutions" 
        subtitle="Dedicated to enhancing the quality of life for families and individuals across Northwest Ohio through compassionate, professional care."
        image="https://picsum.photos/seed/about/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Rooted in Compassion, Driven by Excellence.</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Reliance Care Solutions was founded with a simple yet profound mission: to provide the highest quality of care and support to those who need it most in our community. We recognized a growing need for reliable, compassionate services that treat every individual with the dignity and respect they deserve.
                </p>
                <p>
                  Over the years, we have grown from a small local agency into a comprehensive care provider, serving families across Northwest Ohio. Our team of dedicated professionals brings years of experience and a shared passion for making a positive impact on the lives of our clients.
                </p>
                <p>
                  We are more than just a care agency; we are a partner in your journey. Whether we are providing home care for a senior, support for a child in our youth programs, or respite for a family caregiver, we approach every situation with a heart for service and a commitment to excellence.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-square shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/team/800/800"
                  alt="Our Team"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-primary p-10 rounded-3xl text-white shadow-xl hidden md:block max-w-xs">
                <p className="text-5xl font-bold mb-2">15+</p>
                <p className="text-lg font-medium opacity-80">Years of serving Northwest Ohio families.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="section-padding">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Core Values</h2>
            <p className="text-lg text-slate-600">
              These principles guide everything we do, from the way we interact with our clients to how we support our team members.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Trust',
                desc: 'We build lasting relationships through honesty, reliability, and consistent care.',
                icon: ShieldCheck
              },
              {
                title: 'Compassion',
                desc: 'We treat every client with empathy, warmth, and a genuine heart for service.',
                icon: Heart
              },
              {
                title: 'Excellence',
                desc: 'We strive for the highest standards in everything we do, from training to care delivery.',
                icon: Target
              },
              {
                title: 'Community',
                desc: 'We are deeply committed to the well-being and growth of our local Northwest Ohio community.',
                icon: Users
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                    <Image src="https://picsum.photos/seed/cert1/400/533" alt="Certification" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-square shadow-xl">
                    <Image src="https://picsum.photos/seed/cert2/400/400" alt="Training" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="relative rounded-2xl overflow-hidden aspect-square shadow-xl">
                    <Image src="https://picsum.photos/seed/cert3/400/400" alt="Award" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                    <Image src="https://picsum.photos/seed/cert4/400/533" alt="Community" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Commitment</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Certified, Trained, and Ready to Serve.</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We take our responsibility seriously. Reliance Care Solutions is fully certified and approved by multiple state departments, ensuring that we meet and exceed all regulatory standards for care.
              </p>
              <ul className="space-y-4">
                {[
                  "DODD (Department of Developmental Disabilities) Certified",
                  "ODJFS (Ohio Department of Job and Family Services) Approved",
                  "All staff CPI (Crisis Prevention Institute) Trained",
                  "Person-First Support (PFS) Certified Programs",
                  "Ongoing professional development for all team members",
                  "Comprehensive background checks and insurance"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

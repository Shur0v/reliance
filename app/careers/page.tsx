'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { useForm, FormProvider } from 'react-hook-form';
import FormInput from '@/components/FormInput';
import { Briefcase, Heart, ShieldCheck, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CareersPage() {
  const [submitted, setSubmitted] = useState(false);
  const methods = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader 
        title="Join Our Compassionate Team" 
        subtitle="Build a meaningful career helping others. We are always looking for dedicated individuals to join our mission of care."
        image="https://picsum.photos/seed/career/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Why Work With Us</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">A Career That Makes a Difference.</h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                At Reliance Care Solutions, we believe that our team is our greatest asset. We provide a supportive, inclusive work environment where you can grow professionally while making a real impact in your community.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: 'Competitive Pay', desc: 'We offer industry-leading compensation packages.', icon: Briefcase },
                  { title: 'Flexible Hours', desc: 'Work-life balance is a priority for our team.', icon: Users },
                  { title: 'Paid Training', desc: 'We invest in your professional development.', icon: ShieldCheck },
                  { title: 'Supportive Culture', desc: 'Join a team that feels like family.', icon: Heart }
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <benefit.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{benefit.title}</h4>
                      <p className="text-sm text-slate-500">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 shadow-xl">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="text-2xl font-bold text-slate-900 mb-8">Apply Today</h3>
                    <FormProvider {...methods}>
                      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <FormInput name="firstName" label="First Name" required />
                          <FormInput name="lastName" label="Last Name" required />
                        </div>
                        <FormInput name="email" label="Email Address" type="email" required />
                        <FormInput name="phone" label="Phone Number" required />
                        <FormInput name="position" label="Position Interested In" placeholder="e.g. Caregiver, Nurse, Driver" required />
                        <FormInput name="message" label="Why do you want to join Reliance?" textarea />
                        
                        <button type="submit" className="btn-primary w-full py-4 text-lg">
                          Submit Application <ArrowRight className="w-5 h-5" />
                        </button>
                      </form>
                    </FormProvider>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Application Received!</h3>
                    <p className="text-lg text-slate-600 mb-8">
                      Thank you for your interest in joining Reliance Care Solutions. Our hiring team will review your application and get back to you soon.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="btn-outline"
                    >
                      Submit Another Application
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

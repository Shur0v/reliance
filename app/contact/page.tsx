'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { useForm, FormProvider } from 'react-hook-form';
import FormInput from '@/components/FormInput';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const methods = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader 
        title="Contact Us" 
        subtitle="We are here to answer your questions and provide the support you need. Reach out to our team today."
        image="https://picsum.photos/seed/contact/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">How Can We Help You?</h2>
              <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                Whether you are looking for care for a loved one, have questions about our youth programs, or want to learn more about our services, our team is ready to assist you.
              </p>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Call Us</h4>
                    <p className="text-slate-500 mb-1">Main Office: (419) 555-0123</p>
                    <p className="text-slate-500">24/7 Support: (419) 555-0124</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Email Us</h4>
                    <p className="text-slate-500 mb-1">info@reliancecaresolutions.com</p>
                    <p className="text-slate-500">intake@reliancecaresolutions.com</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Visit Us</h4>
                    <p className="text-slate-500">123 Care Street, Suite 100</p>
                    <p className="text-slate-500">Toledo, OH 43604</p>
                  </div>
                </div>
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
                    <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                      <MessageSquare className="w-6 h-6 text-primary" />
                      Send a Message
                    </h3>
                    <FormProvider {...methods}>
                      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <FormInput name="name" label="Full Name" required />
                          <FormInput name="email" label="Email Address" type="email" required />
                        </div>
                        <FormInput name="phone" label="Phone Number" required />
                        <FormInput name="subject" label="Subject" required />
                        <FormInput name="message" label="Your Message" textarea required />
                        
                        <button type="submit" className="btn-primary w-full py-4 text-lg">
                          Send Message <ArrowRight className="w-5 h-5" />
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
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                    <p className="text-lg text-slate-600 mb-8">
                      Thank you for reaching out. We have received your message and will get back to you as soon as possible.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="btn-outline"
                    >
                      Send Another Message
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

'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { useForm, FormProvider } from 'react-hook-form';
import FormInput from '@/components/FormInput';
import { ClipboardCheck, CheckCircle2, ArrowRight, User, Heart, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';

export default function IntakePage() {
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const methods = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    setSubmitted(true);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div>
      <PageHeader 
        title="Start Your Intake Process" 
        subtitle="Take the first step towards personalized care. Complete our intake form to help us understand your needs."
        image="https://picsum.photos/seed/intake/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-50 p-10 md:p-16 rounded-3xl border border-slate-100 shadow-xl">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Progress Bar */}
                    <div className="mb-12">
                      <div className="flex justify-between mb-4">
                        <span className={`text-sm font-bold uppercase tracking-widest ${step >= 1 ? 'text-primary' : 'text-slate-400'}`}>Contact Info</span>
                        <span className={`text-sm font-bold uppercase tracking-widest ${step >= 2 ? 'text-primary' : 'text-slate-400'}`}>Care Needs</span>
                        <span className={`text-sm font-bold uppercase tracking-widest ${step >= 3 ? 'text-primary' : 'text-slate-400'}`}>Review</span>
                      </div>
                      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-primary"
                          initial={{ width: '33%' }}
                          animate={{ width: `${(step / 3) * 100}%` }}
                        />
                      </div>
                    </div>

                    <FormProvider {...methods}>
                      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
                        {step === 1 && (
                          <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                              <User className="w-6 h-6 text-primary" />
                              Contact Information
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <FormInput name="firstName" label="First Name" required />
                              <FormInput name="lastName" label="Last Name" required />
                            </div>
                            <FormInput name="email" label="Email Address" type="email" required />
                            <FormInput name="phone" label="Phone Number" required />
                            <FormInput name="address" label="Home Address" required />
                            <div className="flex justify-end">
                              <button type="button" onClick={nextStep} className="btn-primary">
                                Next Step <ArrowRight className="w-5 h-5" />
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {step === 2 && (
                          <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                              <Heart className="w-6 h-6 text-primary" />
                              Care Requirements
                            </h3>
                            <FormInput name="serviceType" label="Service Interested In" placeholder="e.g. Home Care, Youth Programs, Respite" required />
                            <FormInput name="recipientName" label="Who is the care for?" required />
                            <FormInput name="needs" label="Briefly describe the care needs" textarea required />
                            <div className="flex justify-between">
                              <button type="button" onClick={prevStep} className="btn-outline">
                                Back
                              </button>
                              <button type="button" onClick={nextStep} className="btn-primary">
                                Next Step <ArrowRight className="w-5 h-5" />
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {step === 3 && (
                          <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                          >
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                              <ShieldCheck className="w-6 h-6 text-primary" />
                              Review & Submit
                            </h3>
                            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                              <p className="text-slate-600 leading-relaxed">
                                Please review your information before submitting. One of our intake specialists will contact you within 24 hours to schedule a detailed assessment.
                              </p>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="font-bold text-slate-900 block">Name:</span>
                                  {methods.watch('firstName')} {methods.watch('lastName')}
                                </div>
                                <div>
                                  <span className="font-bold text-slate-900 block">Service:</span>
                                  {methods.watch('serviceType')}
                                </div>
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <button type="button" onClick={prevStep} className="btn-outline">
                                Back
                              </button>
                              <button type="submit" className="btn-secondary px-10">
                                Submit Intake Form <CheckCircle2 className="w-5 h-5" />
                              </button>
                            </div>
                          </motion.div>
                        )}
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
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Intake Form Submitted!</h3>
                    <p className="text-lg text-slate-600 mb-8">
                      Thank you for choosing Reliance Care Solutions. Our intake team has received your information and will contact you shortly to discuss the next steps.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button 
                        onClick={() => { setSubmitted(false); setStep(1); methods.reset(); }}
                        className="btn-outline"
                      >
                        Submit Another Form
                      </button>
                      <Link href="/" className="btn-primary">
                        Return to Home
                      </Link>
                    </div>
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

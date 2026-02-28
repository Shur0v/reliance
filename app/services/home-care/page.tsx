'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Home } from 'lucide-react';

export default function HomeCarePage() {
  return (
    <ServicePage
      title="Home Care Support"
      subtitle="Independence and Comfort at Home"
      description="Our home care services are designed to help individuals maintain their independence and quality of life while living in their own homes. We provide personalized support ranging from basic companionship to assistance with daily living activities."
      image="https://picsum.photos/seed/homecare/800/600"
      icon={Home}
      whoItIsFor="Our home care is for seniors, individuals with disabilities, or those recovering from illness or injury who need extra support to live safely and comfortably at home."
      benefits={[
        "Personalized care plans tailored to your needs",
        "Assistance with bathing, dressing, and grooming",
        "Light housekeeping and meal preparation",
        "Companionship and emotional support",
        "Medication reminders and health monitoring",
        "Support for family caregivers"
      ]}
      faqs={[
        {
          q: "How do we start home care services?",
          a: "The first step is a free in-home assessment where we discuss your needs and create a personalized care plan."
        },
        {
          q: "Are your caregivers insured and bonded?",
          a: "Yes, all our caregivers are fully insured, bonded, and have undergone thorough background checks."
        },
        {
          q: "Can we change our care schedule?",
          a: "Absolutely. We understand that needs change and we are flexible in adjusting your care plan and schedule."
        }
      ]}
    />
  );
}

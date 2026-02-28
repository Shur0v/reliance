'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { ShieldCheck } from 'lucide-react';

export default function StaffTrainingPage() {
  return (
    <ServicePage
      title="Staff Training (CPI & PFS)"
      subtitle="Excellence Through Professional Development"
      description="We believe that high-quality care starts with highly trained professionals. We offer comprehensive training programs, including Crisis Prevention Institute (CPI) and Person-First Support (PFS), to our staff and other care providers in the community."
      image="https://picsum.photos/seed/training/800/600"
      icon={ShieldCheck}
      whoItIsFor="Our training programs are for our own staff members, as well as other healthcare professionals, educators, and caregivers who want to enhance their skills in crisis prevention and person-centered support."
      benefits={[
        "Certified CPI and PFS training",
        "Enhanced safety for both staff and clients",
        "Improved crisis de-escalation skills",
        "Focus on person-centered care principles",
        "Ongoing professional development",
        "Compliance with state and federal regulations"
      ]}
      faqs={[
        {
          q: "Are these certifications recognized?",
          a: "Yes, CPI and PFS are industry-standard certifications recognized by healthcare and social service agencies nationwide."
        },
        {
          q: "Do you offer training to outside organizations?",
          a: "Yes, we can provide training sessions for other agencies and organizations in the Northwest Ohio area."
        },
        {
          q: "How often is retraining required?",
          a: "Retraining and recertification requirements vary by program but typically occur every 1 to 2 years."
        }
      ]}
    />
  );
}

'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Stethoscope } from 'lucide-react';

export default function NurseServicesPage() {
  return (
    <ServicePage
      title="On-call Nurse Services"
      subtitle="Professional Medical Support When You Need It"
      description="Our on-call nurse services provide peace of mind for families and individuals by ensuring that professional medical advice and support are just a phone call away. Our registered nurses are available to assist with medical concerns, medication management, and health assessments."
      image="https://picsum.photos/seed/nurse/800/600"
      icon={Stethoscope}
      whoItIsFor="This service is ideal for individuals with complex medical needs, those recovering from surgery, or families who want the security of having professional medical oversight for their loved ones."
      benefits={[
        "24/7 access to professional medical advice",
        "Medication management and oversight",
        "Health assessments and monitoring",
        "Coordination with primary care physicians",
        "Wound care and specialized medical support",
        "Reduced hospital readmissions"
      ]}
      faqs={[
        {
          q: "Is this an emergency service?",
          a: "While our nurses can provide immediate advice, you should always call 911 for life-threatening emergencies."
        },
        {
          q: "Can the nurse come to my home?",
          a: "Yes, we offer both telephonic support and scheduled in-home nursing visits based on your care plan."
        },
        {
          q: "Do you provide specialized pediatric nursing?",
          a: "Yes, we have nurses on staff with specific expertise in pediatric care and youth services."
        }
      ]}
    />
  );
}

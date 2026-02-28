'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Heart } from 'lucide-react';

export default function RespiteServicesPage() {
  return (
    <ServicePage
      title="Respite Services"
      subtitle="Giving Caregivers the Break They Deserve"
      description="Caring for a loved one is a rewarding but demanding responsibility. Our respite services provide primary caregivers with a temporary break, ensuring their loved ones continue to receive high-quality, professional care in a safe environment."
      image="https://picsum.photos/seed/respite/800/600"
      icon={Heart}
      whoItIsFor="Our respite services are designed for family caregivers who need time to rest, attend to personal matters, or simply recharge. We support individuals with various needs, including elderly family members, individuals with disabilities, and children with special requirements."
      benefits={[
        "Reduces caregiver stress and burnout",
        "Ensures continuity of professional care",
        "Provides socialization for the care recipient",
        "Flexible scheduling (hourly, daily, or overnight)",
        "Peace of mind for the entire family",
        "Professional medication management if needed"
      ]}
      faqs={[
        {
          q: "How long can respite care last?",
          a: "We offer flexible options ranging from a few hours to several days or even weeks, depending on your family's needs."
        },
        {
          q: "Is respite care covered by insurance?",
          a: "Many waiver programs and some private insurance plans cover respite services. Our team can help you verify your coverage."
        },
        {
          q: "Can care be provided in our home?",
          a: "Yes, we provide both in-home respite care and facility-based options depending on the specific program."
        }
      ]}
    />
  );
}

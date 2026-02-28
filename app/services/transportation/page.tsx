'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Truck } from 'lucide-react';

export default function TransportationPage() {
  return (
    <ServicePage
      title="Non-Medical Transportation"
      subtitle="Reliable Rides for Your Daily Needs"
      description="Our non-medical transportation services ensure that individuals can attend medical appointments, go to work, participate in community activities, and run essential errands safely and reliably. We provide door-to-door assistance for those who need it."
      image="https://picsum.photos/seed/van/800/600"
      icon={Truck}
      whoItIsFor="This service is for individuals with disabilities, seniors, and anyone who lacks reliable transportation or needs assistance getting to and from their destinations."
      benefits={[
        "Safe and reliable door-to-door service",
        "Wheelchair-accessible vehicles available",
        "Punctual arrivals for appointments",
        "Assistance with boarding and exiting",
        "Trained and compassionate drivers",
        "Flexible scheduling for recurring needs"
      ]}
      faqs={[
        {
          q: "How far in advance do I need to book a ride?",
          a: "We recommend booking at least 48 hours in advance, though we try to accommodate shorter notice when possible."
        },
        {
          q: "Can a caregiver ride with me?",
          a: "Yes, we can typically accommodate one additional passenger if needed for support."
        },
        {
          q: "What areas do you cover?",
          a: "We serve most of Northwest Ohio, including Toledo, Maumee, Perrysburg, and surrounding counties."
        }
      ]}
    />
  );
}

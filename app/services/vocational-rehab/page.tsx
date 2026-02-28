'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Briefcase } from 'lucide-react';

export default function VocationalRehabPage() {
  return (
    <ServicePage
      title="Vocational Rehabilitation"
      subtitle="Empowering Your Professional Journey"
      description="Our Vocational Rehabilitation program helps individuals with disabilities prepare for, find, and retain meaningful employment. We provide the tools, training, and support necessary to achieve professional independence."
      image="https://picsum.photos/seed/work/800/600"
      icon={Briefcase}
      whoItIsFor="This program is for individuals with physical or mental disabilities who want to enter or re-enter the workforce. We work with clients at all stages of their career path."
      benefits={[
        "Job readiness training and skill building",
        "Resume development and interview prep",
        "Job searching and placement assistance",
        "On-the-job coaching and support",
        "Employer relationship management",
        "Long-term employment retention support"
      ]}
      faqs={[
        {
          q: "Do you help with finding specific jobs?",
          a: "Yes, we work closely with local employers to find positions that match our clients' skills and interests."
        },
        {
          q: "How long does the program last?",
          a: "The duration varies based on individual goals and needs. We provide support as long as it's necessary for success."
        },
        {
          q: "Is there a cost for these services?",
          a: "Most vocational rehab services are funded through state agencies like OOD (Opportunities for Ohioans with Disabilities)."
        }
      ]}
    />
  );
}

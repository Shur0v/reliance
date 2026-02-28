'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Building2 } from 'lucide-react';

export default function GroupHomePage() {
  return (
    <ServicePage
      title="Group Home Services"
      subtitle="Safe & Supportive Residential Care for Children"
      description="Our group homes provide a stable, nurturing, and structured residential environment for children and adolescents who require specialized care outside of their family home. We focus on creating a sense of belonging and helping youth develop essential life skills."
      image="https://picsum.photos/seed/grouphome/800/600"
      icon={Building2}
      whoItIsFor="Our group home services are for children and youth who may have experienced trauma, have behavioral challenges, or require a higher level of supervision and support than a traditional foster home can provide."
      benefits={[
        "24/7 professional supervision and support",
        "Structured daily routines and activities",
        "Individual and group counseling",
        "Educational support and tutoring",
        "Life skills and social development",
        "Safe and therapeutic living environment"
      ]}
      faqs={[
        {
          q: "How many children live in each home?",
          a: "Our homes are designed to be small and family-like, typically housing 4 to 6 children at a time."
        },
        {
          q: "Can family members visit?",
          a: "Yes, we encourage family involvement and have structured visitation policies to support these connections."
        },
        {
          q: "What kind of training does the staff have?",
          a: "Our staff is trained in trauma-informed care, CPI (Crisis Prevention Institute), and other specialized youth support techniques."
        }
      ]}
    />
  );
}

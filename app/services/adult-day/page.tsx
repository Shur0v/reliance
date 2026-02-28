'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Coffee } from 'lucide-react';

export default function AdultDayServicesPage() {
  return (
    <ServicePage
      title="Adult Day Services"
      subtitle="Engaging Daytime Support & Socialization"
      description="Our Adult Day Services (AM & PM) offer a structured program of social and health-related services in a protective setting. We focus on enriching the lives of adults through meaningful activities, community integration, and professional support."
      image="https://picsum.photos/seed/adultday/800/600"
      icon={Coffee}
      whoItIsFor="This service is ideal for adults who may benefit from socialization, supervision, and assistance with daily activities during the day. It's a perfect solution for families where caregivers work or need daytime support."
      benefits={[
        "Social interaction and peer support",
        "Nutritious meals and snacks provided",
        "Health monitoring and medication assistance",
        "Therapeutic activities and exercise",
        "Community outings and events",
        "Safe and secure environment"
      ]}
      faqs={[
        {
          q: "What are the hours for Adult Day Services?",
          a: "We offer both morning (AM) and afternoon/evening (PM) sessions to accommodate different schedules. Contact us for specific site hours."
        },
        {
          q: "Are meals included?",
          a: "Yes, we provide balanced, nutritious meals and snacks that can accommodate various dietary restrictions."
        },
        {
          q: "Is transportation provided to the center?",
          a: "Yes, we offer non-medical transportation services to and from our Adult Day centers for eligible participants."
        }
      ]}
    />
  );
}

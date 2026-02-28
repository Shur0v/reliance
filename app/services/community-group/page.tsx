'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Users } from 'lucide-react';

export default function CommunityGroupActivitiesPage() {
  return (
    <ServicePage
      title="Community Group Activities"
      subtitle="Building Connections & Life Skills"
      description="We believe in the power of community. Our group activities are designed to promote social inclusion, build essential life skills, and provide fun, engaging experiences for individuals of all abilities."
      image="https://picsum.photos/seed/community/800/600"
      icon={Users}
      whoItIsFor="Our community group activities are open to individuals who want to expand their social circles, learn new skills, and participate more fully in their local community. We offer programs for both youth and adults."
      benefits={[
        "Improved social and communication skills",
        "Increased community integration",
        "Opportunities to make lasting friendships",
        "Exposure to new hobbies and interests",
        "Enhanced self-confidence and independence",
        "Supervised and safe group environments"
      ]}
      faqs={[
        {
          q: "What kind of activities do you offer?",
          a: "Activities range from movie nights and bowling to educational workshops, cooking classes, and local festival visits."
        },
        {
          q: "How large are the groups?",
          a: "We maintain small group sizes to ensure everyone receives adequate attention and can participate comfortably."
        },
        {
          q: "Can I suggest an activity?",
          a: "Absolutely! We love input from our participants and often build our calendar based on their interests."
        }
      ]}
    />
  );
}

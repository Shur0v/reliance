'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { Clock } from 'lucide-react';

export default function EmergencyRespitePage() {
  return (
    <ServicePage
      title="Emergency Respite Placement"
      subtitle="Immediate Support During Family Crises"
      description="Life is unpredictable. Our emergency respite placement services provide immediate, short-term care for children and youth when their primary caregivers face unexpected crises, such as medical emergencies, family loss, or other urgent situations."
      image="https://picsum.photos/seed/emergency/800/600"
      icon={Clock}
      whoItIsFor="This service is for families in Northwest Ohio who find themselves in an immediate crisis and need a safe, professional placement for their children for a short period."
      benefits={[
        "Rapid response and placement (often within hours)",
        "Safe and nurturing environment for children",
        "Professional oversight and care",
        "Coordination with social services and families",
        "Peace of mind during difficult times",
        "Continuity of care and support"
      ]}
      faqs={[
        {
          q: "How quickly can a placement be made?",
          a: "We strive to respond to emergency requests immediately and can often facilitate placement within a few hours."
        },
        {
          q: "How long can an emergency placement last?",
          a: "Emergency respite is typically short-term, ranging from a few days to a couple of weeks while a longer-term plan is developed."
        },
        {
          q: "What information do I need to provide?",
          a: "We will need basic medical information, emergency contacts, and any specific care requirements for the child."
        }
      ]}
    />
  );
}

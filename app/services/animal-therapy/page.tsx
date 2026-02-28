'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { PawPrint } from 'lucide-react';

export default function AnimalTherapyPage() {
  return (
    <ServicePage
      title="Horse & Animal Interactions"
      subtitle="Therapeutic Connections with Nature"
      description="Our animal-assisted therapy and interaction programs provide unique opportunities for emotional growth, physical activity, and social connection. Working with horses and other animals can have profound therapeutic benefits for individuals of all ages."
      image="https://picsum.photos/seed/horse/800/600"
      icon={PawPrint}
      whoItIsFor="This service is particularly beneficial for children and adults with developmental disabilities, emotional challenges, or those who simply find comfort and joy in animal companionship."
      benefits={[
        "Reduced anxiety and stress levels",
        "Improved motor skills and coordination",
        "Enhanced emotional regulation",
        "Increased self-esteem and confidence",
        "Development of empathy and responsibility",
        "Unique sensory experiences"
      ]}
      faqs={[
        {
          q: "Do I need previous experience with animals?",
          a: "No experience is necessary. Our trained staff will guide you through every interaction safely."
        },
        {
          q: "What animals are involved?",
          a: "Our primary focus is on horses, but we also have smaller therapy animals like dogs and rabbits."
        },
        {
          q: "Is this safe for everyone?",
          a: "We conduct thorough assessments to ensure the safety of both our clients and our animals."
        }
      ]}
    />
  );
}

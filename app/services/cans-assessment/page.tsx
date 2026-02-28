'use client';

import React from 'react';
import ServicePage from '@/components/ServicePage';
import { ClipboardCheck } from 'lucide-react';

export default function CansAssessmentPage() {
  return (
    <ServicePage
      title="CANS Assessment"
      subtitle="Certified Assessment for Children & Adolescents"
      description="The Child and Adolescent Needs and Strengths (CANS) assessment is a multi-purpose tool developed to support decision-making, including level of care and service planning, to facilitate quality improvement initiatives, and to allow for the monitoring of outcomes of services."
      image="https://picsum.photos/seed/assessment/800/600"
      icon={ClipboardCheck}
      whoItIsFor="CANS assessments are typically required for children and youth entering the child welfare system or seeking specific behavioral health services in Ohio."
      benefits={[
        "Comprehensive view of a child's needs",
        "Identifies individual and family strengths",
        "Guides effective service planning",
        "Facilitates communication between providers",
        "Monitors progress over time",
        "Standardized and evidence-based approach"
      ]}
      faqs={[
        {
          q: "Who performs the CANS assessment?",
          a: "Our assessments are conducted by certified CANS assessors who have undergone specialized training."
        },
        {
          q: "How long does an assessment take?",
          a: "A typical assessment session lasts between 60 to 90 minutes, depending on the complexity of the situation."
        },
        {
          q: "What happens after the assessment?",
          a: "The results are used to create a personalized care plan and determine the most appropriate level of support for the child."
        }
      ]}
    />
  );
}

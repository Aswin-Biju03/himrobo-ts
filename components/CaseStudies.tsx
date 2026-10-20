'use client';

import React from 'react';

export interface CaseStudyItem {
  id: string;
  category: string;
  title: string;
  description: string;
  metrics: string;
  imageUrl?: string;
}

const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    category: 'High-Volume Production',
    title: 'Precision Enduro Rotor Assembly Line',
    description: 'Autonomous high-speed multi-axis robotic cells delivering sub-millimeter repeatable alignment for precision powertrain components.',
    metrics: '+42% Throughput Increase',
  },
  {
    id: 'cs-2',
    category: 'Intelligent Vision & Quality',
    title: 'Automated Inverter Inspection System',
    description: 'Integrated optical computer vision with real-time AI defect classification directly in-line during production.',
    metrics: '99.98% Defect Capture',
  },
  {
    id: 'cs-3',
    category: 'Autonomous Mobile Logistics',
    title: 'Dynamic Factory Material Transportation',
    description: 'Fleet of synchronized autonomous mobile robots navigating dynamic factory floors with real-time obstacle avoidance.',
    metrics: '35% Operational Cost Reduction',
  },
];

export const CaseStudies: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-orange-500">
          Proven Industry Implementations
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Case Studies & Deployments
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-neutral-400">
          Explore how HIM Robotics transforms manufacturing and automation across Europe, North America, and Asia-Pacific.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CASE_STUDIES.map((study) => (
          <div
            key={study.id}
            className="flex flex-col justify-between rounded-2xl bg-neutral-900/50 border border-neutral-800 p-6 hover:border-neutral-700 transition-all shadow-xl"
          >
            <div>
              <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">
                {study.category}
              </span>
              <h3 className="mt-2 text-xl font-bold text-white leading-snug">
                {study.title}
              </h3>
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                {study.description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs">
              <span className="font-semibold text-white">{study.metrics}</span>
              <span className="text-orange-500 font-medium">Read details ?</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;

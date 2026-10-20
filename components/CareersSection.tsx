'use client';

import React from 'react';

export interface CareersSectionProps {
  onJoinClick?: () => void;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ onJoinClick }) => {
  return (
    <section className="relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl border border-neutral-800/80 bg-neutral-900/60 backdrop-blur-xl p-8 sm:p-12 lg:p-16 text-center shadow-2xl">
        {/* Ambient Gradient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-800/80 border border-neutral-700/60 text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          Careers at HIM Robotics
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Build the Future of Industrial Automation
        </h2>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400 mb-8 leading-relaxed">
          We are pioneering next-generation autonomous robotics and precision engineering.
          While we do not have open roles at this exact moment, we are always eager to connect with exceptional talent.
        </p>

        {/* No Current Openings Card */}
        <div className="max-w-md mx-auto rounded-2xl bg-neutral-950/70 border border-neutral-800 p-6 mb-8 text-neutral-400">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-700 mx-auto mb-3 text-orange-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">No Active Openings Right Now</h3>
          <p className="text-sm text-neutral-400">
            Check back soon or send us an open application. We keep outstanding profiles on file for upcoming robotics initiatives.
          </p>
        </div>

        {/* CTA Button */}
        <div>
          <button
            onClick={onJoinClick}
            className="inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all"
          >
            <span>Send Open Application</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

export interface ServiceDetail {
  num: string;
  tag: string;
  title: string;
  shortDesc: string;
  specs: {
    overview: string;
    capabilities: string[];
    useCases: string[];
  };
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    num: '01',
    tag: 'Consulting',
    title: 'Knowledge based consulting',
    shortDesc:
      'Design and manufacturing intelligence: product improvements that reduce part count and cost, engineering problem solving through analysis, optimum part handling solutions, and automation with PLCs, sensors and actuators.',
    specs: {
      overview:
        'End-to-end consulting transforming legacy production workflows into agile, data-guided manufacturing operations.',
      capabilities: [
        'Design for Automated Assembly (DFAA) & part reduction',
        'FEA / CFD stress, thermal, and kinematic simulation',
        'Custom PLC logic, industrial fieldbus, and sensor integration',
        'Tooling optimization and cycle time reduction',
      ],
      useCases: ['Automotive powertrain & chassis assembly', 'Electronics miniaturization', 'Robotic pick-and-place optimization'],
    },
  },
  {
    num: '02',
    tag: 'Tech Solutions',
    title: 'Technology Solutions',
    shortDesc:
      'Robotics and Internet of Things: industrial, commercial and defence / nuclear applications, sensor selection with circuitry for data capture, and data analytics from transformation to machine-learning insight.',
    specs: {
      overview:
        'Turnkey robotic cells and edge telemetry pipelines engineered for harsh, high-reliability production environments.',
      capabilities: [
        'Multi-axis industrial robot arm programming & kinematics',
        'Ruggedized custom edge IoT DAQ hardware & PCBs',
        'Low-latency field telemetry & real-time analytics dashboards',
        'Autonomous mobile robot (AMR) material logistics',
      ],
      useCases: ['Nuclear decommissioning & remote handling', 'Aerospace composite inspection', 'High-throughput warehouse sorting'],
    },
  },
  {
    num: '03',
    tag: 'Recommender',
    title: 'Recommender Systems',
    shortDesc:
      'Manufacturing and assembly risk prediction, engineering de-skilling to reduce human error, and anomaly detection with actionable early warning of failures.',
    specs: {
      overview:
        'Industrial AI algorithms that foresee quality variance and guide shopfloor personnel before defects happen.',
      capabilities: [
        'Real-time anomaly detection with millisecond warning times',
        'Computer vision assembly step verification & de-skilling',
        'Predictive maintenance telemetry on spindles and actuators',
        'Process yield optimization with root-cause identification',
      ],
      useCases: ['Zero-defect precision component assembly', 'Bearing & servo motor health tracking', 'Shopfloor digital work instructions'],
    },
  },
  {
    num: '04',
    tag: 'Labs / Research',
    title: 'Labs / Research',
    shortDesc:
      'Gesture recognition for intuitive interfaces, visual inspection with camera, laser and IR sensors, and custom AI that combines sensors and data into adaptive systems.',
    specs: {
      overview:
        'Applied frontier research fusing multimodal perception and adaptive neural networks for next-generation human-machine interaction.',
      capabilities: [
        'Spatial gesture recognition & touchless cobot interaction',
        'Sub-millimeter 3D laser profilers and IR thermal inspection',
        'Edge neural models running low-power inference',
        'Self-calibrating multi-camera computer vision pipelines',
      ],
      useCases: ['Sterile cleanroom robotics guidance', 'High-speed weld & surface flaw classification', 'Adaptive cobot path planning'],
    },
  },
];

export interface ServicesDeckProps {
  className?: string;
  data?: ServiceDetail[];
}

export default function ServicesDeck({ className = '', data = SERVICES_DATA }: ServicesDeckProps) {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [modalService, setModalService] = useState<ServiceDetail | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Sync active card with scroll progress across the 400lvh height
  useEffect(() => {
    const handleScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      if (total <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / total));
      const idx = Math.min(data.length - 1, Math.max(0, Math.floor(progress * data.length)));
      setActiveIdx(idx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [data.length]);

  // Tab click smooth scroll
  const handleTabClick = (idx: number) => {
    setActiveIdx(idx);
    const sec = sectionRef.current;
    if (!sec) return;

    const rect = sec.getBoundingClientRect();
    const total = sec.offsetHeight - window.innerHeight;
    const targetY = window.scrollY + rect.top + total * (idx / data.length) + 10;

    // Support Lenis smooth scroller if available
    const win = window as unknown as { __lenis?: { scrollTo: (y: number) => void }; lenis?: { scrollTo: (y: number) => void } };
    const lenis = win.__lenis || win.lenis;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // Close modal on Escape key
  const closeModal = useCallback(() => {
    setModalService(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalService) {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalService, closeModal]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`bg-grey-100 relative h-[400lvh] border-t ${className}`}
      style={{ borderTopColor: '#d3d0c5' }}
    >
      <div className="grid-pile sticky top-0 h-lvh overflow-clip">
        <div className="layout-grid pb-gutter-outer tablet:gap-y-20 relative h-full content-between gap-y-12 pt-(--header-height)">
          {/* Section Heading with colored badge tags */}
          <h2 className="col-span-full">
            <span className="tablet:gap-0.75 laptop:gap-1.25 flex flex-col gap-0.5">
              <span className="flex flex-wrap gap-[inherit]">
                <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2">
                  <span
                    className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-white"
                    style={{ backgroundColor: '#e05c00' }}
                  >
                    Services we
                  </span>
                </span>
              </span>
              <span className="flex flex-wrap gap-[inherit]">
                <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] aspect-square">
                  <span
                    className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) self-stretch text-black"
                    style={{ backgroundColor: '#FFFFFF' }}
                  />
                </span>
                <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2">
                  <span
                    className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-black"
                    style={{ backgroundColor: '#FFFFFF' }}
                  >
                    provide
                  </span>
                </span>
              </span>
            </span>
          </h2>

          {/* Separate Physical Cards Deck Wrap */}
          <div
            aria-live="polite"
            className="him-services-deck-wrap tablet:max-w-100 col-span-full flex w-full flex-col gap-4 justify-self-end him-in-view"
          >
            {/* Top 4 Interactive Tabs */}
            <div className="him-tabs-grid" role="tablist" aria-label="Services Navigation">
              {data.map((svc, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={svc.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`him-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleTabClick(idx)}
                    title={svc.tag}
                  >
                    <span className="him-tab-num">{svc.num}</span>
                    <span className="him-tab-title">{svc.tag}</span>
                  </button>
                );
              })}
            </div>

            {/* Separate Physical Service Cards */}
            <div className="him-cards-deck">
              {data.map((svc, idx) => {
                const isActive = idx === activeIdx;
                const isNext = idx > activeIdx;
                const isPrev = idx < activeIdx;
                const stateClass = isActive ? ' is-active' : isNext ? ' is-next' : ' is-prev';

                return (
                  <div
                    key={svc.num}
                    data-is-active={isActive}
                    data-card-index={idx}
                    className={`him-service-card${stateClass}`}
                  >
                    {/* Card Header */}
                    <div className="him-card-header">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="him-live-dot" />
                        <span className="him-badge-text">
                          {svc.num} • {svc.tag}
                        </span>
                      </div>
                      <span className="him-step-badge">
                        {svc.num} / {String(data.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="him-card-title text-heading-4">{svc.title}</h3>

                    {/* Card Description */}
                    <div className="him-card-desc text-paragraph-medium">
                      <p>{svc.shortDesc}</p>
                    </div>

                    {/* Card Footer */}
                    <div className="him-card-footer">
                      <div className="him-card-dots">
                        {data.map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`him-card-dot ${dotIdx === idx ? 'active' : ''}`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        className="him-detail-btn"
                        onClick={() => setModalService(svc)}
                        title={`Explore ${svc.title} Specs`}
                        aria-label={`Explore Specs for ${svc.title}`}
                      >
                        <span>Explore Specs</span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Modal Dialog */}
      {modalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalService.title} Detailed Specifications`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 animate-in fade-in zoom-in-95 duration-200"
            style={{ maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50/70">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-accent-primary">
                  {modalService.num} • {modalService.tag} Specifications
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                aria-label="Close specifications dialog"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{modalService.title}</h3>
                <p className="mt-2 text-base text-gray-600 leading-relaxed">
                  {modalService.specs.overview}
                </p>
              </div>

              {/* Core Capabilities */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Core Engineering Capabilities
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {modalService.specs.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-accent-primary font-bold">✓</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Use Cases */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Target Industrial Applications
                </h4>
                <div className="flex flex-wrap gap-2">
                  {modalService.specs.useCases.map((uc, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800 border border-gray-200"
                    >
                      {uc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-500">HIM Robotics Specification Dossier</span>
              <div className="flex gap-2">
                <a
                  href={`mailto:sales@himrobo.com?subject=Inquiry%20regarding%20${encodeURIComponent(modalService.title)}`}
                  className="px-4 py-2 text-xs font-bold rounded-full bg-accent-primary text-white hover:bg-accent-secondary transition-colors"
                >
                  Consult on this Service →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

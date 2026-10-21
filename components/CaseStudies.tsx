import React from 'react';

export interface CaseStudiesProps {
  className?: string;
}

export default function CaseStudies({ className = '' }: CaseStudiesProps) {
  return (
    <section id="case-studies" className={`layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium) ${className}`}>
      <h2 className="laptop:col-span-6 laptop:row-start-1 col-span-full max-w-175">
        <span className="tablet:gap-0.75 laptop:gap-1.25 flex flex-col gap-0.5">
          <span className="flex flex-wrap gap-[inherit]">
            <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] aspect-square">
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) self-stretch text-black"
                style={{ backgroundColor: '#e05c00' }}
              />
            </span>
            <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2">
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-white"
                style={{ backgroundColor: '#061A1E' }}
              >
                Case Studies
              </span>
            </span>
          </span>
          <span className="flex flex-wrap gap-[inherit]">
            <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2">
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-black"
                style={{ backgroundColor: '#FFFFFF' }}
              >
                proven in production
              </span>
            </span>
          </span>
        </span>
      </h2>

      <div className="text-paragraph-large tablet:col-span-8 tablet:mt-16 laptop:col-span-5 laptop:row-start-2 laptop:self-start laptop:max-w-150 col-span-6 col-start-1 mt-12 flex flex-col gap-5">
        <p>
          <strong className="font-bold">&ldquo;Please contact us for detailed case studies&rdquo;</strong> &mdash; HIM Robotics deploys proven automation solutions across automotive, industrial machinery, and advanced electronics.
        </p>
        <p>
          To protect client proprietary processes, full implementation dossiers, ROI benchmarks, and technical specifications are available on request.
        </p>
        <p className="pt-2">
          <a href="mailto:sales@himrobo.com" className="text-accent-primary font-bold hover:underline">
            Request case studies &rarr;
          </a>
        </p>
      </div>

      <div className="bg-grey-100 rounded-medium tablet:col-span-10 tablet:col-start-3 tablet:mt-30 laptop:col-span-6 laptop:col-start-7 laptop:row-span-full laptop:mt-0 laptop:self-start z-above-content relative col-span-5 col-start-2 mt-20 aspect-19/20 border border-black flex items-center justify-center p-8 overflow-clip">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="size-16 rounded-full bg-accent-primary/10 flex items-center justify-center text-accent-primary">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-lg text-grey-900">Enterprise Production Deployments</h4>
            <p className="text-sm text-grey-600 max-w-xs mt-1">Verified ROI and performance metrics in Tier-1 robotics manufacturing.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

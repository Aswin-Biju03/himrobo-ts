import React from 'react';

export interface CareersProps {
  className?: string;
}

export default function Careers({ className = '' }: CareersProps) {
  return (
    <section id="careers" className={`layout-grid tablet:gap-y-20 laptop:gap-y-28 gap-y-12 py-(--spacer-medium) ${className}`}>
      <h2 className="text-heading-1 laptop:max-w-210 tablet:max-w-130 col-span-full max-w-100 place-self-center text-center text-balance">
        <span role="text" aria-label="Careers at HIM Robotics">
          <span>
            <span
              className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:1.25em] laptop:[--tag-height:1.3em]"
              style={{ ['--delay' as string]: '0s' }}
              aria-hidden="true"
            >
              <span className="tag-module__QuwtYa__base bg-grey-100" />
              <span className="tag-module__QuwtYa__layer" style={{ ['--index' as string]: 0, background: '#e05c00' }} />
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-baseline text-white"
                style={{ backgroundColor: '#e05c00', ['--index' as string]: 1 }}
              >
                Careers
              </span>
            </span>
          </span>{' '}
          <span className="headline-module__HuFjrq__word" style={{ ['--delay' as string]: '0.2s' }} aria-hidden="true">
            at
          </span>{' '}
          <span>
            <span
              className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:1.25em] laptop:[--tag-height:1.3em]"
              style={{ ['--delay' as string]: '0.4s' }}
              aria-hidden="true"
            >
              <span className="tag-module__QuwtYa__base bg-grey-100" />
              <span className="tag-module__QuwtYa__layer" style={{ ['--index' as string]: 0, background: '#061A1E' }} />
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-baseline text-white"
                style={{ backgroundColor: '#061A1E', ['--index' as string]: 1 }}
              >
                HIM Robotics
              </span>
            </span>
          </span>
        </span>
      </h2>

      <div className="tablet:col-span-12 desktop:col-span-10 desktop:col-start-2 col-span-6 col-start-1 him-careers-grid">
        <div className="him-careers-manifesto">
          <div className="him-careers-meta">
            <span className="him-careers-kicker">
              <span className="him-careers-dot" aria-hidden="true" />
              01 / Talent &amp; Culture
            </span>
            <span className="him-careers-region-tag">Pune · EU · US · APAC</span>
          </div>

          <div className="him-careers-body">
            <h3 className="him-careers-headline">
              Building the future of <span className="him-careers-accent">intelligent robotics.</span>
            </h3>
            <div className="him-careers-copy">
              <p className="him-careers-lead">
                At HIM Robotics, we believe the most impactful engineering happens where intelligent software meets physical hardware.
              </p>
              <p className="him-careers-sub">
                We offer the agility and direct ownership of a high-tech startup, combined with decades of Tier-1 deployment experience across Europe, the US, and Asia-Pacific.
              </p>
            </div>
          </div>

          <div className="him-careers-metrics">
            <div className="him-careers-metric">
              <span className="him-careers-metric-val is-accent">100%</span>
              <span className="him-careers-metric-label">Hardware + AI Ownership</span>
            </div>
            <div className="him-careers-metric">
              <span className="him-careers-metric-val">Global</span>
              <span className="him-careers-metric-label">EU, US &amp; APAC Footprint</span>
            </div>
          </div>
        </div>

        <div className="him-careers-roster">
          <div className="him-careers-roster-head">
            <span className="him-careers-roster-kicker">02 / Hiring Status</span>
            <span className="him-careers-status-pill">
              <span className="him-careers-status-dot" aria-hidden="true" />
              Fully Staffed
            </span>
          </div>

          <div className="him-careers-roster-intro">
            <h4 className="him-careers-roster-title">No active opportunities for now</h4>
            <p className="him-careers-roster-desc">
              All engineering and deployment positions are currently filled. We are not actively hiring at this moment, but our talent pool is always open for standout contributors.
            </p>
          </div>

          <div className="him-careers-disciplines">
            <span className="him-careers-disciplines-label">Disciplines we hire for in the future</span>
            <ul className="him-careers-list">
              <li className="him-careers-list-item">
                <span className="him-careers-item-left">
                  <span className="him-careers-item-idx">01</span>
                  <span className="him-careers-item-name">Robotics Software</span>
                </span>
                <span className="him-careers-item-tag">ROS2 · C++</span>
              </li>
              <li className="him-careers-list-item">
                <span className="him-careers-item-left">
                  <span className="him-careers-item-idx">02</span>
                  <span className="him-careers-item-name">ML &amp; Computer Vision</span>
                </span>
                <span className="him-careers-item-tag">Perception</span>
              </li>
              <li className="him-careers-list-item">
                <span className="him-careers-item-left">
                  <span className="him-careers-item-idx">03</span>
                  <span className="him-careers-item-name">Hardware &amp; Mechatronics</span>
                </span>
                <span className="him-careers-item-tag">Kinematics</span>
              </li>
              <li className="him-careers-list-item">
                <span className="him-careers-item-left">
                  <span className="him-careers-item-idx">04</span>
                  <span className="him-careers-item-name">Embedded Systems</span>
                </span>
                <span className="him-careers-item-tag">Real-Time</span>
              </li>
              <li className="him-careers-list-item">
                <span className="him-careers-item-left">
                  <span className="him-careers-item-idx">05</span>
                  <span className="him-careers-item-name">PLC &amp; Automation</span>
                </span>
                <span className="him-careers-item-tag">Field Deploy</span>
              </li>
            </ul>
          </div>

          <div className="him-careers-cta-wrap">
            <p className="him-careers-cta-hint">Want to be on our radar for future expansion? Join our talent network.</p>
            <a
              href="mailto:sales@himrobo.com?subject=Talent%20Pool%20Application%20-%20HIM%20Robotics"
              target="_blank"
              rel="noopener noreferrer"
              className="group grid-pile text-button bg-accent-primary him-careers-cta cursor-pointer items-center overflow-clip rounded-full [--outline-offset:var(--outline-offset-inset)]"
            >
              <span className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-tertiary delay-0" aria-hidden="true" />
              <span className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-secondary delay-50" aria-hidden="true" />
              <span className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none him-careers-cta-wipe-end delay-120" aria-hidden="true" />
              <span className="him-careers-cta-label justify-self-center">
                <span>Join Talent Network</span>
                <span className="him-careers-cta-arrow" aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

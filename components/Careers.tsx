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

      <div className="tablet:col-span-12 desktop:col-span-10 desktop:col-start-2 tablet:flex-row tablet:gap-14 laptop:gap-20 tablet:p-columns-1/1 rounded-medium desktop:rounded-large col-span-6 col-start-1 flex flex-col gap-10 border border-black bg-white px-8 py-12">
        <div className="tablet:w-1/2 flex flex-col justify-between gap-8">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#e05c00' }} />
              <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569' }}>
                Talent &amp; Culture
              </span>
            </div>
            <h3 className="text-heading-3" style={{ margin: 0, lineHeight: 1.25 }}>
              Building the future of intelligent robotics.
            </h3>
            <p style={{ fontSize: '16px', color: '#475569', lineHeight: 1.6, margin: 0 }}>
              At HIM Robotics, we believe the most impactful engineering happens where intelligent software meets physical hardware.
              <br />
              <br />
              We offer the agility and direct ownership of a high-tech startup, combined with decades of Tier-1 deployment experience across Europe, the US, and Asia-Pacific.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '32px', fontWeight: 700, color: '#e05c00', lineHeight: 1 }}>100%</span>
              <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#64748b' }}>
                Hardware + AI Ownership
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '32px', fontWeight: 700, color: '#061A1E', lineHeight: 1 }}>Global</span>
              <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: '#64748b' }}>
                EU, US &amp; APAC Footprint
              </span>
            </div>
          </div>
        </div>

        <div className="tablet:w-1/2 flex flex-col justify-between gap-6">
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#94a3b8' }} />
                <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569' }}>
                  Hiring Status
                </span>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 600, background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '9999px', padding: '4px 12px', color: '#475569' }}>
                Fully Staffed
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0, lineHeight: 1.3 }}>
                No active opportunities for now
              </h4>
              <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.6 }}>
                All engineering and deployment positions are currently filled. We are not actively hiring at this moment, but our talent pool is always open for standout contributors.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '16px', borderTop: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b' }}>
                Disciplines we hire for in the future:
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: 500, background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '9999px', padding: '6px 14px', color: '#334155' }}>
                  Robotics Software
                </span>
                <span style={{ fontSize: '13px', fontWeight: 500, background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '9999px', padding: '6px 14px', color: '#334155' }}>
                  ML &amp; Computer Vision
                </span>
                <span style={{ fontSize: '13px', fontWeight: 500, background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '9999px', padding: '6px 14px', color: '#334155' }}>
                  Hardware &amp; Mechatronics
                </span>
                <span style={{ fontSize: '13px', fontWeight: 500, background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '9999px', padding: '6px 14px', color: '#334155' }}>
                  Embedded Systems
                </span>
                <span style={{ fontSize: '13px', fontWeight: 500, background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '9999px', padding: '6px 14px', color: '#334155' }}>
                  PLC &amp; Automation
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
              Want to be on our radar for future expansion? Join our talent network.
            </p>
            <a
              href="mailto:sales@himrobo.com?subject=Talent%20Pool%20Application%20-%20HIM%20Robotics"
              target="_blank"
              rel="noopener noreferrer"
              className="group grid-pile text-button bg-accent-primary h-11 w-fit cursor-pointer items-center overflow-clip rounded-full text-white font-medium [--outline-offset:var(--outline-offset-inset)]"
            >
              <span className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-tertiary delay-0" aria-hidden="true" />
              <span className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-secondary delay-50" aria-hidden="true" />
              <span className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-black delay-120" aria-hidden="true" />
              <span className="relative justify-self-center px-5">Join Talent Network →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

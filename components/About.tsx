import React from 'react';

export interface AboutProps {
  className?: string;
}

export default function About({ className = '' }: AboutProps) {
  return (
    <section id="about" className={`layout-grid laptop:grid-rows-[auto_1fr] py-(--spacer-medium) ${className}`}>
      <h2 className="laptop:col-span-6 laptop:row-start-1 col-span-full max-w-175">
        <span className="tablet:gap-0.75 laptop:gap-1.25 flex flex-col gap-0.5">
          <span className="flex flex-wrap gap-[inherit]">
            <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2">
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-white"
                style={{ backgroundColor: '#061A1E' }}
              >
                Built on
              </span>
            </span>
          </span>
          <span className="flex flex-wrap gap-[inherit]">
            <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] aspect-square">
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) self-stretch text-black"
                style={{ backgroundColor: '#FFBD00' }}
              />
            </span>
            <span className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:4rem] tablet:[--tag-height:6rem] laptop:[--tag-height:8rem] text-heading-2">
              <span
                className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-stretch text-black"
                style={{ backgroundColor: '#EF6156' }}
              >
                industry experience
              </span>
            </span>
          </span>
        </span>
      </h2>

      <div className="text-paragraph-large tablet:col-span-8 tablet:mt-16 laptop:col-span-5 laptop:row-start-2 laptop:self-start laptop:max-w-150 col-span-6 col-start-1 mt-12">
        <p>
          <strong className="font-bold">HIM Robotics</strong> provides expert technology solutions aiming to improve engineering productivity and reduce product cost.
        </p>
        <p className="mt-4">
          Using data transformation, statistical analysis, and machine learning, we find patterns, make predictions, and turn process data into actionable insight.
        </p>
      </div>

      <figure
        className="asset-container tablet:col-span-10 tablet:col-start-3 tablet:mt-30 laptop:col-span-6 laptop:col-start-7 laptop:row-span-full laptop:mt-0 laptop:self-start rounded-medium col-span-6 col-start-1 mt-20 overflow-clip"
        style={{ aspectRatio: '755 / 503' }}
        data-animate-on-load="true"
      >
        <img
          draggable={false}
          alt="HIM Robotics Engineering and Manufacturing Experience"
          loading="lazy"
          width={755}
          height={503}
          decoding="async"
          className="asset-media"
          style={{ color: 'transparent', objectFit: 'cover' }}
          sizes="(min-width: 1680px) 47.71vw, (min-width: 1280px) 47.25vw, (min-width: 768px) 76.46vw, 88.06vw"
          srcSet="/local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1787188790-250715-ian-ward-myford2-9898-1.png&w=384&q=90 384w, /local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1787188790-250715-ian-ward-myford2-9898-1.png&w=768&q=90 768w, /local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1787188790-250715-ian-ward-myford2-9898-1.png&w=1280&q=90 1280w, /local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1787188790-250715-ian-ward-myford2-9898-1.png&w=1600&q=90 1600w"
          src="/local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1787188790-250715-ian-ward-myford2-9898-1.png&w=1600&q=90"
        />
      </figure>
    </section>
  );
}

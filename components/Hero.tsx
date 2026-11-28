'use client';

import React, { useState, useEffect, useCallback } from 'react';
import RoboticsCanvas from './RoboticsCanvas';

export interface HeroProps {
  className?: string;
}

export interface CarouselSlide {
  id: number;
  alt: string;
  imageSrc: string;
}

export const HERO_SLIDES: CarouselSlide[] = [
  {
    id: 1,
    alt: 'Image showing manufacturing details',
    imageSrc:
      '/local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1786993338-20230817_ian-ward_enduro_rotor_line_7656-4.png&w=1600&q=90',
  },
  {
    id: 2,
    alt: 'Factory detail',
    imageSrc:
      '/local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1787265940-20240531_ian-ward_normal-production_sms3083-3.png&w=1600&q=90',
  },
  {
    id: 3,
    alt: 'Image showing manufacturing details',
    imageSrc:
      '/local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1786993338-20240531_ian-ward_normal-production_sms3105-4.png&w=1600&q=90',
  },
  {
    id: 4,
    alt: 'Image showing manufacturing details',
    imageSrc:
      '/local-image?url=https%3A%2F%2Fwww.datocms-assets.com%2F221981%2F1786993338-20230823_ian-ward_inverter_line_8684-1.png&w=1600&q=90',
  },
];

export default function Hero({ className = '' }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <div className={`grow ${className}`}>
      {/* 3D Model Scene & Animated Wordmark Header */}
      <section className="px-gutter-outer tablet:gap-y-48 desktop:px-8 relative flex flex-col gap-y-56 pt-(--spacer-extra-large)">
        {/* Robotics 3D WebGL Canvas Layer */}
        <RoboticsCanvas />

        {/* HIM ROBOTICS Dual SVG Wordmark */}
        <span
          className="z-above-content tablet:gap-[4.5vw] flex flex-col gap-[9.2vw]"
          aria-label="HIM Robotics"
        >
          {/* HIM Wordmark */}
          <svg
            className="tablet:h-[12vw] tablet:w-auto w-[49%] self-start wordmark-module__3hxyDG__reveal"
            viewBox="0 0 333 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Letter H */}
            <g style={{ '--index': 0 } as React.CSSProperties}>
              <path
                d="M10.298 0.427C4.61 0.427 0 5.037 0 10.725L0 87.545C0 93.232 4.61 97.842 10.298 97.842S20.596 93.232 20.596 87.544L20.596 10.724C20.596 5.037 15.986 0.427 10.298 0.427Z M79.698 0.427C74.01 0.427 69.4 5.037 69.4 10.725L69.4 87.545C69.4 93.232 74.01 97.842 79.698 97.842S89.996 93.232 89.996 87.544L89.996 10.724C89.996 5.037 85.386 0.427 79.698 0.427Z M0 59.4345h90V38.8345H0Z"
                fill="currentColor"
              />
              <path
                d="M10.298 0.427C4.61 0.427 0 5.037 0 10.725L0 87.545C0 93.232 4.61 97.842 10.298 97.842S20.596 93.232 20.596 87.544L20.596 10.724C20.596 5.037 15.986 0.427 10.298 0.427Z"
                pathLength="1"
              />
              <path
                d="M79.698 0.427C74.01 0.427 69.4 5.037 69.4 10.725L69.4 87.545C69.4 93.232 74.01 97.842 79.698 97.842S89.996 93.232 89.996 87.544L89.996 10.724C89.996 5.037 85.386 0.427 79.698 0.427Z"
                pathLength="1"
              />
              <path d="M0 59.4345h90V38.8345H0Z" pathLength="1" />
            </g>

            {/* Letter I */}
            <g style={{ '--index': 1 } as React.CSSProperties}>
              <path
                d="M115.598 0.427C109.91 0.427 105.3 5.037 105.3 10.725L105.3 87.545C105.3 93.232 109.91 97.842 115.598 97.842S125.896 93.232 125.896 87.544L125.896 10.724C125.896 5.037 121.286 0.427 115.598 0.427Z"
                fill="currentColor"
              />
              <path
                d="M115.598 0.427C109.91 0.427 105.3 5.037 105.3 10.725L105.3 87.545C105.3 93.232 109.91 97.842 115.598 97.842S125.896 93.232 125.896 87.544L125.896 10.724C125.896 5.037 121.286 0.427 115.598 0.427Z"
                pathLength="1"
              />
            </g>

            {/* Letter M */}
            <g style={{ '--index': 2 } as React.CSSProperties}>
              <path
                d="M161.796 44.028L183.46 84.725C187.187 91.725 197.22 91.725 200.947 84.725L222.611 44.028L222.611 87.293C222.611 92.875 226.951 97.633 232.533 97.831C238.391 98.044 243.211 93.354 243.211 87.541L243.211 13.415C243.211 6.239 237.394 0.422 230.219 0.422A12.994 12.994 0 0 0 218.75 7.308L192.203 57.162L165.657 7.31A12.993 12.993 0 0 0 154.189 0.423C147.013 0.423 141.196 6.24 141.196 13.416L141.196 87.54C141.196 93.354 146.016 98.044 151.874 97.831C157.456 97.632 161.797 92.875 161.797 87.293L161.797 44.028Z"
                fill="currentColor"
              />
              <path
                d="M161.796 44.028L183.46 84.725C187.187 91.725 197.22 91.725 200.947 84.725L222.611 44.028L222.611 87.293C222.611 92.875 226.951 97.633 232.533 97.831C238.391 98.044 243.211 93.354 243.211 87.541L243.211 13.415C243.211 6.239 237.394 0.422 230.219 0.422A12.994 12.994 0 0 0 218.75 7.308L192.203 57.162L165.657 7.31A12.993 12.993 0 0 0 154.189 0.423C147.013 0.423 141.196 6.24 141.196 13.416L141.196 87.54C141.196 93.354 146.016 98.044 151.874 97.831C157.456 97.632 161.797 92.875 161.797 87.293L161.797 44.028Z"
                pathLength="1"
              />
            </g>
          </svg>

          {/* ROBOTICS Wordmark */}
          <svg
            className="tablet:h-[12vw] tablet:w-auto w-full self-end wordmark-module__3hxyDG__reveal"
            style={{ '--index-start': 3 } as React.CSSProperties}
            viewBox="0 0 679 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Letter R */}
            <g style={{ '--index': 0 } as React.CSSProperties}>
              <path
                d="M20.6 47.552V18.06h17.791c3.965 0 7.246.586 9.847 1.76 2.633 1.14 4.583 2.821 5.851 5.04 1.3 2.221 1.95 4.948 1.95 8.183 0 3.204-.65 5.884-1.95 8.04-1.268 2.156-3.203 3.773-5.803 4.852-2.601 1.078-5.867 1.617-9.8 1.617H20.601Z M43.607 64.101l15.514 29.032l-0.002 0.002c1.745 3.267 5.092 5.468 8.795 5.507c7.62 0.08 12.483 -8.056 8.848 -14.725l-13.517 -24.73c4.18 -2.38 7.46 -5.514 9.82 -9.452c2.797 -4.654 4.19 -10.227 4.19 -16.689s-1.383 -12.036 -4.14 -16.796c-2.73 -4.788 -6.706 -8.484 -11.94 -11.087C55.982 2.53 49.703 1.215 42.34 1.215H10.97C4.912 1.215 0 6.127 0 12.185v75.81c0 5.675 4.441 10.543 10.116 10.644c5.775 0.103 10.483 -4.55 10.483 -10.302V64.101h23.008Z"
                fill="currentColor"
              />
              <path
                d="M20.6 47.552V18.06h17.791c3.965 0 7.246.586 9.847 1.76 2.633 1.14 4.583 2.821 5.851 5.04 1.3 2.221 1.95 4.948 1.95 8.183 0 3.204-.65 5.884-1.95 8.04-1.268 2.156-3.203 3.773-5.803 4.852-2.601 1.078-5.867 1.617-9.8 1.617H20.601Z"
                pathLength="1"
              />
              <path
                d="M43.607 64.101l15.514 29.032l-0.002 0.002c1.745 3.267 5.092 5.468 8.795 5.507c7.62 0.08 12.483 -8.056 8.848 -14.725l-13.517 -24.73c4.18 -2.38 7.46 -5.514 9.82 -9.452c2.797 -4.654 4.19 -10.227 4.19 -16.689s-1.383 -12.036 -4.14 -16.796c-2.73 -4.788 -6.706 -8.484 -11.94 -11.087C55.982 2.53 49.703 1.215 42.34 1.215H10.97C4.912 1.215 0 6.127 0 12.185v75.81c0 5.675 4.441 10.543 10.116 10.644c5.775 0.103 10.483 -4.55 10.483 -10.302V64.101h23.008Z"
                pathLength="1"
              />
            </g>

            {/* Letter O */}
            <g style={{ '--index': 1 } as React.CSSProperties}>
              <path
                d="M134.271.002c-27.608 0-49.988 22.38-49.988 49.988s22.38 49.988 49.988 49.988 49.988-22.38 49.988-49.988S161.879.002 134.271.002Z M134.271 79.377c-16.23 0-29.387-13.157-29.387-29.387s13.157-29.387 29.387-29.387 29.388 13.157 29.388 29.387-13.158 29.387-29.388 29.387Z"
                fill="currentColor"
              />
              <path
                d="M134.271.002c-27.608 0-49.988 22.38-49.988 49.988s22.38 49.988 49.988 49.988 49.988-22.38 49.988-49.988S161.879.002 134.271.002Z"
                pathLength="1"
              />
              <path
                d="M134.271 79.377c-16.23 0-29.387-13.157-29.387-29.387s13.157-29.387 29.387-29.387 29.388 13.157 29.388 29.387-13.158 29.387-29.388 29.387Z"
                pathLength="1"
              />
            </g>

            {/* Letter B */}
            <g style={{ '--index': 2 } as React.CSSProperties}>
              <path
                d="M214.738 81.803h20.692c5.74 0 9.925-1.094 12.558-3.283 2.633-2.22 3.949-5.169 3.949-8.847 0-2.695-.65-5.073-1.95-7.135-1.3-2.062-3.155-3.678-5.566-4.852-2.378-1.173-5.217-1.76-8.514-1.76h-21.168v25.878l-.001-.001Z M214.738 41.988h19.169c2.823 0 5.328-.492 7.517-1.474 2.219-1.015 3.963-2.442 5.232-4.283 1.3-1.839 1.95-4.044 1.95-6.612 0-3.52-1.252-6.358-3.757-8.515-2.474-2.156-5.994-3.234-10.56-3.234h-19.551v24.117Z M194.136 49.933V12.196c0 -6.059 4.911 -10.971 10.971 -10.971h31.938v0.01c20.791 0 32.353 9.907 32.353 25.231c0 9.04 -4.018 15.686 -11.585 19.952A1.066 1.066 0 0 0 257.892 48.322c9.756 4.476 14.979 13.098 14.979 23.587c0 16.235 -12.132 26.722 -34.578 26.722l1.374 0.01h-34.56c-6.059 0 -10.971 -4.911 -10.971 -10.971V49.933Z"
                fill="currentColor"
              />
              <path
                d="M214.738 81.803h20.692c5.74 0 9.925-1.094 12.558-3.283 2.633-2.22 3.949-5.169 3.949-8.847 0-2.695-.65-5.073-1.95-7.135-1.3-2.062-3.155-3.678-5.566-4.852-2.378-1.173-5.217-1.76-8.514-1.76h-21.168v25.878l-.001-.001Z"
                pathLength="1"
              />
              <path
                d="M214.738 41.988h19.169c2.823 0 5.328-.492 7.517-1.474 2.219-1.015 3.963-2.442 5.232-4.283 1.3-1.839 1.95-4.044 1.95-6.612 0-3.52-1.252-6.358-3.757-8.515-2.474-2.156-5.994-3.234-10.56-3.234h-19.551v24.117Z"
                pathLength="1"
              />
              <path
                d="M194.136 49.933V12.196c0 -6.059 4.911 -10.971 10.971 -10.971h31.938v0.01c20.791 0 32.353 9.907 32.353 25.231c0 9.04 -4.018 15.686 -11.585 19.952A1.066 1.066 0 0 0 257.892 48.322c9.756 4.476 14.979 13.098 14.979 23.587c0 16.235 -12.132 26.722 -34.578 26.722l1.374 0.01h-34.56c-6.059 0 -10.971 -4.911 -10.971 -10.971V49.933Z"
                pathLength="1"
              />
            </g>

            {/* Letter O */}
            <g style={{ '--index': 3 } as React.CSSProperties}>
              <path
                d="M328.791.002c-27.608 0-49.988 22.38-49.988 49.988s22.38 49.988 49.988 49.988 49.988-22.38 49.988-49.988S356.399.002 328.791.002Z M328.791 79.377c-16.23 0-29.388-13.157-29.388-29.387s13.158-29.387 29.388-29.387c16.23 0 29.387 13.157 29.387 29.387s-13.157 29.387-29.387 29.387Z"
                fill="currentColor"
              />
              <path
                d="M328.791.002c-27.608 0-49.988 22.38-49.988 49.988s22.38 49.988 49.988 49.988 49.988-22.38 49.988-49.988S356.399.002 328.791.002Z"
                pathLength="1"
              />
              <path
                d="M328.791 79.377c-16.23 0-29.388-13.157-29.388-29.387s13.158-29.387 29.388-29.387c16.23 0 29.387 13.157 29.387 29.387s-13.157 29.387-29.387 29.387Z"
                pathLength="1"
              />
            </g>

            {/* Letter T */}
            <g style={{ '--index': 4 } as React.CSSProperties}>
              <path
                d="M427.084 21.197h21.569c5.627 0 10.189 -4.562 10.189 -10.19c0 -5.626 -4.562 -10.188 -10.189 -10.188h-63.515c-5.627 0 -10.189 4.562 -10.189 10.189s4.562 10.189 10.189 10.189h21.588v67.265c0 5.685 4.66 10.282 10.369 10.178c5.604 -0.102 9.989 -4.91 9.989 -10.516V21.197Z"
                fill="currentColor"
              />
              <path
                d="M427.084 21.197h21.569c5.627 0 10.189 -4.562 10.189 -10.19c0 -5.626 -4.562 -10.188 -10.189 -10.188h-63.515c-5.627 0 -10.189 4.562 -10.189 10.189s4.562 10.189 10.189 10.189h21.588v67.265c0 5.685 4.66 10.282 10.369 10.178c5.604 -0.102 9.989 -4.91 9.989 -10.516V21.197Z"
                pathLength="1"
              />
            </g>

            {/* Letter I */}
            <g style={{ '--index': 5 } as React.CSSProperties}>
              <path
                d="M479.653 1.221c5.687 0 10.298 4.612 10.298 10.299v76.823c0 5.688-4.611 10.299-10.298 10.299-5.686 0-10.299-4.611-10.299-10.299V11.52c0-5.687 4.612-10.299 10.299-10.299Z"
                fill="currentColor"
              />
              <path
                d="M479.653 1.221c5.687 0 10.298 4.612 10.298 10.299v76.823c0 5.688-4.611 10.299-10.298 10.299-5.686 0-10.299-4.611-10.299-10.299V11.52c0-5.687 4.612-10.299 10.299-10.299Z"
                pathLength="1"
              />
            </g>

            {/* Letter C */}
            <g style={{ '--index': 6 } as React.CSSProperties}>
              <path
                d="M500.945 49.986c0 27.452 21.688 49.528 49.136 49.99c14.857 0.249 28.263 -5.982 37.569 -16.056c4.131 -4.473 3.518 -11.533 -1.333 -15.214c-4.265 -3.237 -10.23 -2.602 -13.879 1.316c-5.362 5.756 -13.01 9.352 -21.497 9.352c-16.855 0 -30.391 -14.181 -29.329 -31.267c0.899 -14.447 12.511 -26.272 26.94 -27.413c9.539 -0.754 18.217 3.055 24.081 9.476c3.536 3.873 9.511 4.272 13.688 1.1l0.004 -0.004c4.768 -3.621 5.535 -10.603 1.493 -15.02C578.68 6.262 565.539 0 550.941 0c-27.614 0 -49.996 22.381 -49.996 49.986Z"
                fill="currentColor"
              />
              <path
                d="M500.945 49.986c0 27.452 21.688 49.528 49.136 49.99c14.857 0.249 28.263 -5.982 37.569 -16.056c4.131 -4.473 3.518 -11.533 -1.333 -15.214c-4.265 -3.237 -10.23 -2.602 -13.879 1.316c-5.362 5.756 -13.01 9.352 -21.497 9.352c-16.855 0 -30.391 -14.181 -29.329 -31.267c0.899 -14.447 12.511 -26.272 26.94 -27.413c9.539 -0.754 18.217 3.055 24.081 9.476c3.536 3.873 9.511 4.272 13.688 1.1l0.004 -0.004c4.768 -3.621 5.535 -10.603 1.493 -15.02C578.68 6.262 565.539 0 550.941 0c-27.614 0 -49.996 22.381 -49.996 49.986Z"
                pathLength="1"
              />
            </g>

            {/* Letter S */}
            <g style={{ '--index': 7 } as React.CSSProperties}>
              <path
                d="M641.056 99.976c-14.852.458-29.645-5.873-38.804-15.513-4.065-4.28-3.567-11.132 1.085-14.766 4.092-3.196 9.882-2.661 13.474 1.087 7.439 6.13 18.009 10.417 25.474 10.313 10.627-.15 15.755-6.22 15.256-11.495-.421-4.44-4.948-8.784-19.394-11.732-16.599-3.386-34.212-9.715-34.499-30.175-.15-10.803 9.485-27.307 36.124-27.682l.004.004c6.186-.087 14.965 1.512 21.292 4.858h.009a38.505 38.505 0 0 1 11.691 9.482c3.059 3.67 2.576 9.131-1.047 12.245-3.7 3.181-9.266 2.711-12.423-1.008-4.83-5.69-11.816-8.312-19.281-8.207-10.628.15-15.756 6.22-15.257 11.494.421 4.44 4.948 8.784 19.394 11.732 16.599 3.387 33.621 8.537 34.475 28.422.178 12.681-8.282 30.53-37.572 30.941"
                fill="currentColor"
              />
              <path
                d="M641.056 99.976c-14.852.458-29.645-5.873-38.804-15.513-4.065-4.28-3.567-11.132 1.085-14.766 4.092-3.196 9.882-2.661 13.474 1.087 7.439 6.13 18.009 10.417 25.474 10.313 10.627-.15 15.755-6.22 15.256-11.495-.421-4.44-4.948-8.784-19.394-11.732-16.599-3.386-34.212-9.715-34.499-30.175-.15-10.803 9.485-27.307 36.124-27.682l.004.004c6.186-.087 14.965 1.512 21.292 4.858h.009a38.505 38.505 0 0 1 11.691 9.482c3.059 3.67 2.576 9.131-1.047 12.245-3.7 3.181-9.266 2.711-12.423-1.008-4.83-5.69-11.816-8.312-19.281-8.207-10.628.15-15.756 6.22-15.257 11.494.421 4.44 4.948 8.784 19.394 11.732 16.599 3.387 33.621 8.537 34.475 28.422.178 12.681-8.282 30.53-37.572 30.941"
                pathLength="1"
              />
            </g>
          </svg>
        </span>

        {/* Decorative Pill Capsule Spans (Matched to original) */}
        <div
          className="flex justify-between laptop:px-[inherit]"
          style={{ visibility: 'hidden', opacity: 0 }}
          aria-hidden="true"
        >
          <span
            className="w-[32%] rounded-full bg-white aspect-2/5 z-behind-content"
            style={{ transform: 'translateY(-22%)' }}
          />
          <span
            className="w-[32%] rounded-full bg-white mt-[6.4%] aspect-square self-start z-above-content"
            style={{ transform: 'translateY(0%)' }}
          />
          <span
            className="w-[32%] rounded-full bg-white aspect-2/5 z-behind-content"
            style={{ transform: 'translateY(-22%)' }}
          />
        </div>
      </section>

      {/* Hero Headline & Mission Statement */}
      <section className="layout-grid laptop:gap-y-14 gap-y-8 pt-(--spacer-small) not-has-[+[data-block=structured-text]]:pb-(--spacer-small) first:pt-(--spacer-large)">
        <h1 className="text-heading-1 tablet:col-span-9 tablet:col-start-2 laptop:col-span-9 laptop:col-start-3 laptop:max-w-250 col-span-6 col-start-1 text-balance">
          <span
            role="text"
            aria-label="HIM Robotics is providing expert technology solutions to improve engineering productivity."
          >
            {/* Tag 1: HIM Robotics */}
            <span className="-ml-(--tag-padding-inline)">
              <span
                className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:1.25em] laptop:[--tag-height:1.3em]"
                data-reveal-type="fan"
                data-can-reveal="false"
                style={{ '--delay': '0s' } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="tag-module__QuwtYa__base bg-grey-100" />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 0, background: '#061a1e' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 1, background: '#ffbd00' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-baseline text-white"
                  style={{ backgroundColor: '#e05c00', '--index': 2 } as React.CSSProperties}
                >
                  HIM Robotics
                </span>
              </span>
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word"
              data-can-reveal="false"
              style={{ '--delay': '0.2s' } as React.CSSProperties}
              aria-hidden="true"
            >
              is
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word mr-(--tag-padding-inline)"
              data-can-reveal="false"
              style={{ '--delay': '0.4s' } as React.CSSProperties}
              aria-hidden="true"
            >
              providing
            </span>{' '}
            {/* Tag 2: expert */}
            <span className="-ml-(--tag-padding-inline) mr-(--tag-padding-inline)">
              <span
                className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:1.25em] laptop:[--tag-height:1.3em]"
                data-reveal-type="fan"
                data-can-reveal="false"
                style={{ '--delay': '0.6s' } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="tag-module__QuwtYa__base bg-grey-100" />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 0, background: '#ef6156' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 1, background: '#e05c00' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 2, background: '#ffbd00' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-baseline text-black"
                  style={{ backgroundColor: '#FFFFFF', '--index': 3 } as React.CSSProperties}
                >
                  expert
                </span>
              </span>
            </span>{' '}
            {/* Tag 3: technology */}
            <span className="-ml-(--tag-padding-inline)">
              <span
                className="grid-pile-inline h-(--tag-height) overflow-clip rounded-[calc(var(--tag-height)/2)] whitespace-nowrap *:rounded-[inherit] [--tag-height:1.25em] laptop:[--tag-height:1.3em]"
                data-reveal-type="fan"
                data-can-reveal="false"
                style={{ '--delay': '0.8s' } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="tag-module__QuwtYa__base bg-grey-100" />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 0, background: '#ef6156' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 1, background: '#e05c00' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer"
                  style={{ '--index': 2, background: '#ffbd00' } as React.CSSProperties}
                />
                <span
                  className="tag-module__QuwtYa__layer flex h-full items-center leading-(--tag-height) px-(--tag-padding-inline) self-baseline text-black"
                  style={{ backgroundColor: '#EF6156', '--index': 3 } as React.CSSProperties}
                >
                  technology
                </span>
              </span>
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word"
              data-can-reveal="false"
              style={{ '--delay': '1s' } as React.CSSProperties}
              aria-hidden="true"
            >
              solutions
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word"
              data-can-reveal="false"
              style={{ '--delay': '1.2s' } as React.CSSProperties}
              aria-hidden="true"
            >
              to
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word"
              data-can-reveal="false"
              style={{ '--delay': '1.4s' } as React.CSSProperties}
              aria-hidden="true"
            >
              improve
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word"
              data-can-reveal="false"
              style={{ '--delay': '1.6s' } as React.CSSProperties}
              aria-hidden="true"
            >
              engineering
            </span>{' '}
            <span
              className="headline-module__HuFjrq__word"
              data-can-reveal="false"
              style={{ '--delay': '1.8s' } as React.CSSProperties}
              aria-hidden="true"
            >
              productivity.
            </span>
          </span>
        </h1>

        <div className="text-paragraph-large tablet:col-span-7 tablet:col-start-2 laptop:col-span-5 laptop:col-start-3 laptop:max-w-150 col-span-6 col-start-1">
          <p>
            <strong className="font-bold">HIM Robotics</strong> is founded and managed by young,
            dynamic and seasoned professionals with creative minds, passion for excellence and a
            strong vision for success. The promoters are Masters in Engineering and Management from
            premier schools.
          </p>
          <p className="mt-4">
            Having decades of industry experience, spanning across various industries in Europe, US
            and Asia-Pacific, we provide expert solutions tailored to meet customer requirements.
          </p>
        </div>
      </section>

      {/* Hero Interactive Image Carousel */}
      <section
        className="grid-pile aspect-2/1 him-carousel-section"
        style={{ height: '80vh', maxHeight: '80vh', overflow: 'hidden', borderRadius: '20px' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <ol
          aria-live="polite"
          className="grid-pile bg-grey-100 isolate overflow-clip"
          style={{ '--wipe-duration': '0.8s' } as React.CSSProperties}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <li
                key={slide.id}
                className="transition-[clip-path] duration-(--wipe-duration) ease-in-out [clip-path:inset(0)] data-[is-active=false]:[clip-path:inset(0_0_100%_0)] data-[is-active=true]:transition-none"
                data-is-active={isActive ? 'true' : 'false'}
                aria-hidden={!isActive}
                style={{ zIndex: isActive ? 2 : 1 }}
              >
                <div
                  className="size-full transition-transform duration-700 ease-out"
                  style={{ transform: isActive ? 'translateY(0px)' : 'translateY(-32px)' }}
                >
                  <figure
                    className="asset-container size-full"
                    data-animate-on-load="true"
                    data-has-lazy-load-background="true"
                  >
                    <img
                      draggable={false}
                      alt={slide.alt}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      width={3200}
                      height={1600}
                      decoding="async"
                      className="asset-media"
                      style={{ color: 'transparent', objectFit: 'cover' }}
                      sizes="100vw"
                      src={slide.imageSrc}
                    />
                  </figure>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Decorative corner circles */}
        <span className="pointer-events-none relative select-none" aria-hidden="true">
          <span className="absolute top-0 left-[70%] aspect-square w-[20%] -translate-y-1/2 rounded-full bg-white" />
          <span className="absolute top-0 left-[90%] aspect-square w-[20%] -translate-y-1/2 rounded-full bg-white" />
        </span>

        {/* Carousel Pagination Controls */}
        <ul className="flex gap-0.75 mb-gutter-outer self-end justify-self-center z-above-content">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            const isBeforeActive = idx < activeSlide;

            return (
              <li key={slide.id}>
                <button
                  type="button"
                  aria-label={`Show slide ${slide.id}`}
                  aria-current={isActive}
                  onClick={() => setActiveSlide(idx)}
                  className="group relative flex cursor-pointer items-center after:absolute after:-inset-x-0.25 after:-inset-y-3.5 after:content-['']"
                >
                  <span
                    data-is-active={isActive ? 'true' : 'false'}
                    data-is-before-active={isBeforeActive ? 'true' : 'false'}
                    className="bg-grey-100 tablet:h-4 tablet:w-4 data-[is-active=true]:tablet:w-20 data-[is-active=true]:laptop:w-31 data-[is-before-active=true]:bg-accent-primary h-3 w-3 overflow-clip rounded-full transition-[width,opacity,background-color] duration-200 ease-in-out group-hover:data-[is-active=false]:opacity-50 data-[is-active=true]:w-15 motion-reduce:transition-none"
                  >
                    <span
                      data-is-active={isActive ? 'true' : 'false'}
                      data-is-before-active={isBeforeActive ? 'true' : 'false'}
                      className="bg-accent-primary block h-full w-full rounded-full opacity-0 transition-opacity delay-0 duration-200 ease-in-out data-[is-active=true]:opacity-100 data-[is-active=true]:duration-0 data-[is-before-active=true]:delay-200 data-[is-before-active=true]:duration-0 motion-reduce:transition-none"
                      style={{
                        transform: isActive ? 'translateX(0%)' : 'translateX(-100%)',
                      }}
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

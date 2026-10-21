'use client';

import React from 'react';
import Navbar from './Navbar';

export interface HeaderProps {
  className?: string;
  onContactClick?: () => void;
}

export default function Header({ className = '', onContactClick }: HeaderProps) {
  const handleContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onContactClick) {
      onContactClick();
    } else {
      // Trigger native contact dialog if present
      const dialogBtn = document.querySelector('button[aria-haspopup="dialog"]') as HTMLButtonElement | null;
      if (dialogBtn && dialogBtn !== e.currentTarget) {
        dialogBtn.click();
      }
    }
  };

  return (
    <header
      className={`z-header px-gutter-outer gap-x-gutter-inner pointer-events-none fixed inset-x-0 top-0 flex items-center justify-between py-(--header-padding-block) transition-opacity delay-350 duration-350 ease-(--ease-in-out) motion-reduce:transition-none [[data-game=playing]_&]:opacity-0 [[data-game=playing]_&]:delay-0 ${className}`}
    >
      <a className="pointer-events-auto" aria-label="Go to HIM Robotics home" href="/">
        <svg
          className="h-16 w-auto"
          viewBox="0 0 80 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M25.6 51.2V12.8C25.6 5.73 19.87 0 12.8 0S0 5.73 0 12.8v38.4C0 58.27 5.73 64 12.8 64s12.8-5.73 12.8-12.8Z"
          />
          <path fill="currentColor" d="M0 38.4h80V25.6H0Z" />
          <path
            fill="currentColor"
            d="M80 51.2V12.8C80 5.73 74.27 0 67.2 0c-7.069 0-12.8 5.73-12.8 12.8v38.4c0 7.07 5.731 12.8 12.8 12.8C74.27 64 80 58.27 80 51.2Z"
          />
        </svg>
      </a>

      {/* Central Glassmorphic Navbar */}
      <Navbar />

      {/* Right Action Buttons */}
      <nav aria-label="Action Navigation">
        <ul className="tablet:gap-2 flex flex-wrap items-end justify-end gap-1">
          <li>
            <a
              href="mailto:sales@himrobo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group grid-pile text-button bg-accent-primary h-10 w-fit cursor-pointer items-center overflow-clip rounded-full text-white [--outline-offset:var(--outline-offset-inset)] pointer-events-auto"
            >
              <span
                className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-tertiary delay-0"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-secondary delay-50"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-black delay-120"
                aria-hidden="true"
              />
              <span className="relative justify-self-center px-4">Join us</span>
            </a>
          </li>
          <li>
            <button
              type="button"
              className="group grid-pile text-button bg-accent-primary h-10 w-fit cursor-pointer items-center overflow-clip rounded-full text-white [--outline-offset:var(--outline-offset-inset)] pointer-events-auto"
              aria-haspopup="dialog"
              aria-expanded="false"
              onClick={handleContact}
            >
              <span
                className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-tertiary delay-0"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-accent-secondary delay-50"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none size-full -translate-x-full rounded-[inherit] transition-transform duration-600 ease-in-out group-hover:translate-x-0 motion-reduce:transition-none bg-black delay-120"
                aria-hidden="true"
              />
              <span className="relative justify-self-center px-4">Contact</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

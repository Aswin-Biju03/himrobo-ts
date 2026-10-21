'use client';

import React, { useEffect, useState } from 'react';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'careers', label: 'Careers' },
];

export interface NavbarProps {
  className?: string;
  items?: NavItem[];
}

export default function Navbar({ className = '', items = NAV_ITEMS }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const probeY = scrollY + window.innerHeight * 0.35;
      let current = '';

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (probeY >= top && probeY < top + height) {
            current = item.id;
          }
        }
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 60) {
        current = 'careers';
      }

      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetEl = document.getElementById(id);
    if (!targetEl) return;

    // Check for Lenis smooth scroller
    const win = window as unknown as { __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void }; lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void } };
    const lenis = win.__lenis || win.lenis;

    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(targetEl, { offset: -90 });
    } else {
      const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }

    if (window.history && window.history.pushState) {
      window.history.pushState(null, '', `#${id}`);
    }
    setActiveId(id);
  };

  return (
    <nav className={`him-navbar pointer-events-auto ${className}`} aria-label="Main Navigation">
      <ul className="him-nav-list">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`him-nav-link ${isActive ? 'active' : ''}`}
                data-nav-target={item.id}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

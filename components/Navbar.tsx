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

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const nextEl = i + 1 < items.length ? document.getElementById(items[i + 1].id) : null;
          const bottom = nextEl ? nextEl.offsetTop : top + el.offsetHeight;
          if (probeY >= top && probeY < bottom) {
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
    let targetEl = document.getElementById(id);
    if (!targetEl) {
      const h2List = Array.from(document.querySelectorAll('h2'));
      if (id === 'about') {
        const h2 = h2List.find(el => el.textContent?.includes('Built on'));
        if (h2) targetEl = h2.closest('section');
      } else if (id === 'services') {
        targetEl = document.querySelector('section.h-\\[400lvh\\]') || document.querySelector('section[class*="400lvh"]');
      } else if (id === 'case-studies') {
        const h2 = h2List.find(el => el.textContent?.includes('Case Studies'));
        if (h2) targetEl = h2.closest('section');
      } else if (id === 'careers') {
        const h2 = h2List.find(el => el.textContent?.includes('Careers'));
        if (h2) targetEl = h2.closest('section');
      }
    }
    if (!targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = rect.top + scrollTop;

    window.scrollTo({
      top: Math.round(targetY),
      behavior: 'smooth'
    });

    if (window.history && window.history.pushState) {
      window.history.pushState(null, '', '#' + id);
    }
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

'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/', label: 'Home', num: '01' },
  { href: '/about', label: 'About', num: '02' },
  { href: '/projects', label: 'Projects', num: '03' },
  { href: '/reviews', label: 'Reviews', num: '04' },
  { href: '/contact', label: 'Get in Touch', num: '05' },
];

export function MenuOverlay() {
  const pathname = usePathname();

  const closeMenu = () => {
    document.getElementById('menuOverlay')?.classList.remove('open');
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  return (
    <div className="menu-overlay" id="menuOverlay">
      <button className="menu-close" onClick={closeMenu} aria-label="Close menu">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <line x1="1" y1="1" x2="11" y2="11" />
          <line x1="11" y1="1" x2="1" y2="11" />
        </svg>
      </button>
      <div className="menu-nav">
        {menuItems.map((item) => (
          <div className="menu-item" key={item.href}>
            <Link
              href={item.href}
              className={`menu-item-link${pathname === item.href ? ' active' : ''}`}
              onClick={closeMenu}
            >
              <span className="menu-num">{item.num}</span>
              <span className="menu-label">{item.label}</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

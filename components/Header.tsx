'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/concept', label: 'Concept' },
  { href: '/architecture', label: 'Architecture' },
  { href: '/cuisine', label: 'Cuisine' },
  { href: '/experience', label: 'Experience' },
  { href: '/vision', label: 'Vision' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        Atelier <em>Lillian</em>
      </Link>

      <nav className="desktop-nav">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-actions">
        <Link href="/reservation" className="nav-cta desktop-only">
          Reserve
        </Link>

        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <ul>
          {links.map((link, i) => (
            <li key={link.href} style={{ transitionDelay: `${i * 45}ms` }}>
              <Link
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li style={{ transitionDelay: `${links.length * 45}ms` }}>
            <Link href="/reservation" className="mobile-reserve">
              Reserve
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

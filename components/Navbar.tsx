'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;

      setScrolled(y > 60);

      if (y > lastScrollY.current + 5 && y > 200) setHidden(true);
      else if (y < lastScrollY.current - 5 || y < 200) setHidden(false);

      lastScrollY.current = y;

      const sections = ['hero', 'projects', 'services', 'metrics', 'process', 'testimonials', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMenuOpen(false);

  const navLinks = [
    { href: '#projects', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
    { href: '#testimonials', label: 'Clients' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        id="navbar"
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          padding: '0 clamp(1.5rem, 5vw, 4rem)',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
          borderBottom: '1px solid transparent',
          transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
          background: scrolled ? 'rgba(5,5,8,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottomColor: scrolled ? 'var(--border)' : 'transparent',
        }}
      >
        
       <a
  href="/"
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
  }}
>
  <Image
    src="/logo.png"
    alt="WebUrgINT Logo"
    width={42}
    height={42}
    priority
  />

  <span
    style={{
      fontSize: '1.8rem',
      fontWeight: 800,
      color: '#fff',
      letterSpacing: '-0.03em',
      fontFamily: 'var(--font-display)',
    }}
  >
    WebUrgINT
  </span>
</a>

        <ul style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1.5rem, 3vw, 2.5rem)', listStyle: 'none' }} className="nav-links-desktop">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                style={{
                  fontSize: '0.875rem',
                  color: activeSection === href.slice(1) ? 'var(--text)' : 'var(--text2)',
                  textDecoration: 'none',
                  letterSpacing: '0.02em',
                  transition: 'color 0.2s',
                  position: 'relative',
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          style={{ padding: '0.5rem 1.25rem', background: 'var(--s-accent2)', color: '#fff', borderRadius: '6px', fontSize: '0.875rem', fontWeight: 500, textDecoration: 'none', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
          className="nav-cta-desktop"
        >
          Book a Call
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          style={{ display: 'none', width: 36, height: 36, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 5, padding: 0 }}
          className="nav-menu-btn"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              style={{
                display: 'block', width: 16, height: 1.5,
                background: 'var(--text)', borderRadius: 1, transition: 'all 0.3s',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(4.5px, 4.5px)'
                    : i === 2 ? 'rotate(-45deg) translate(4.5px, -4.5px)'
                    : undefined
                  : undefined,
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile nav */}
      <nav
        style={{
          position: 'fixed',
          top: 72, left: 0, right: 0,
          background: 'rgba(5,5,8,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          zIndex: 999,
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
          opacity: menuOpen ? 1 : 0,
          transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
          pointerEvents: menuOpen ? 'all' : 'none',
        }}
        className="mobile-nav"
      >
        {navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={closeMobile}
            style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: '1rem', padding: '0.75rem 0', borderBottom: '1px solid var(--border)', transition: 'color 0.2s' }}
          >
            {label}
          </a>
        ))}
      </nav>

      <style>{`
        @media (max-width: 900px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta-desktop { display: none !important; }
          .nav-menu-btn { display: flex !important; }
        }
        .nav-cta-desktop:hover {
          background: var(--accent2) !important;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(124,106,255,0.35);
        }
      `}</style>
    </>
  );
}

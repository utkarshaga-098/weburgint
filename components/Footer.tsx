"use client";
export default function Footer() {
  const services = ['Business Websites', 'E-Commerce', 'Landing Pages', 'Web Apps', 'Automation'];
  const company = [
    { label: 'Portfolio', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];
  const connect = [
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'Dribbble', href: '#' },
  ];

  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '4rem clamp(1.5rem, 5vw, 4rem) 2.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }} className="footer-grid">
          <div>
            <a href="#" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'var(--text)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: '0.5rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 12px var(--accent)', animation: 'pulse 2s infinite', display: 'block' }} />
              Dev Studio
            </a>
            <p style={{ fontSize: '0.875rem', color: 'var(--text3)', marginTop: '1rem', maxWidth: 280, lineHeight: 1.7 }}>
              Premium web development and digital experiences. Based in India, working with businesses worldwide.
            </p>
          </div>

          <FooterCol title="Services" links={services.map((s) => ({ label: s, href: '#services' }))} />
          <FooterCol title="Company" links={company} />
          <FooterCol title="Connect" links={connect} />
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '2rem', borderTop: '1px solid var(--border)', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>© 2026 Dev Studio. Crafted with precision.</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {[{ label: 'GH', aria: 'GitHub' }, { label: 'in', aria: 'LinkedIn' }, { label: '𝕏', aria: 'Twitter' }].map(({ label, aria }) => (
              <a
                key={aria}
                href="#"
                aria-label={aria}
                style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', color: 'var(--text2)', textDecoration: 'none', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = 'var(--accent)'; el.style.borderColor = 'var(--accent)'; el.style.color = '#fff'; }}
                onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = 'var(--surface)'; el.style.borderColor = 'var(--border)'; el.style.color = 'var(--text2)'; }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '1.25rem' }}>
        {title}
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              style={{ fontSize: '0.875rem', color: 'var(--text2)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text2)'; }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

'use client';

import { useEffect } from 'react';

function useRevealAndCounters() {
  useEffect(() => {
    // Reveal
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('#metrics .reveal').forEach((el) => revealObs.observe(el));

    // Counter
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
              const target = parseInt(el.dataset.count ?? '0');
              const suffix = el.dataset.suffix ?? '';
              const duration = 1800;
              const start = performance.now();
              const step = (now: number) => {
                const progress = Math.min((now - start) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 4);
                el.textContent = Math.round(ease * target) + suffix;
                if (progress < 1) requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
            });
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    const grid = document.querySelector('.metrics-grid');
    if (grid) counterObs.observe(grid);

    return () => { revealObs.disconnect(); counterObs.disconnect(); };
  }, []);
}

const metrics = [
  { count: 50, suffix: '+', label: 'Projects Delivered' },
  { count: 98, suffix: '%', label: 'Client Satisfaction' },
  { count: 95, suffix: '+', label: 'Avg Lighthouse Score' },
  { count: 24, suffix: 'h', label: 'Response Time' },
];

const whyFeatures = [
  { icon: '🚀', title: 'Speed-First Development', desc: 'Every site targets Lighthouse 95+. Fast sites rank higher, convert more, and keep users engaged.' },
  { icon: '🔒', title: 'Enterprise-Grade Security', desc: 'JWT auth, RBAC, rate limiting, SQL injection prevention, and OWASP compliance built in from day one.', delay: 'reveal-delay-1' },
  { icon: '📈', title: 'Conversion-Optimized', desc: 'Every element is strategically designed to guide visitors toward your business goals and maximize ROI.', delay: 'reveal-delay-2' },
  { icon: '🛠️', title: 'Full-Stack Capability', desc: 'From pixel-perfect frontend to scalable backend and cloud infrastructure — one developer, full ownership.' },
  { icon: '♿', title: 'Accessible by Default', desc: 'WCAG AA compliant. Keyboard navigable, screen reader friendly, and inclusive for all users.', delay: 'reveal-delay-1' },
  { icon: '☁️', title: 'Cloud-Native Infrastructure', desc: 'AWS-hosted with CDN, auto-scaling, 99.9% uptime SLA, daily backups, and monitoring dashboards.', delay: 'reveal-delay-2' },
];

export default function Metrics() {
  useRevealAndCounters();

  return (
    <section id="metrics" style={{ background: 'linear-gradient(180deg, var(--bg) 40%, var(--bg3) 50%, var(--bg) 10%)' }}>
      <div className="section-inner">
        <div className="section-tag reveal">By The Numbers</div>
        <h2 className="section-title reveal">Why Businesses<br />Choose Me</h2>

        <div
          className="metrics-grid reveal"
          style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1px',
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '20px',
  overflow: 'hidden',
  marginTop: '4rem'
}}
        >
          {metrics.map(({ count, suffix, label }) => (
            <div  
              key={label}
              style={{ padding: '2.5rem 2rem', background: '#050508', textAlign: 'center', transition: 'background 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--surface)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg)'; }}
            >
              <div
                data-count={count}
                data-suffix={suffix}
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: '0.5rem', background: 'linear-gradient(135deg, var(--s-text) 0%, var(--s-accent3) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                0{suffix}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--s-text3)', letterSpacing: '0.03em' }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '5rem' }}>
          {whyFeatures.map((f) => (
            <div
              key={f.title}
              className={`reveal${f.delay ? ' ' + f.delay : ''}`}
              style={{ display: 'flex', gap: '1rem', padding: '1.5rem', background: 'var(--s-surface)', border: '1px solid var(--border)', borderRadius: 'var(--r)', transition: 'all 0.25s' }}
              onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = 'rgba(124,106,255,0.25)'; el.style.background = 'var(--s-surface2)'; }}
              onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = 'var(--border)'; el.style.background = 'var(--s-surface)'; }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(124,106,255,0.1)', border: '1px solid rgba(124,106,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>
                {f.icon}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.4rem' }}>{f.title}</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--s-text2)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

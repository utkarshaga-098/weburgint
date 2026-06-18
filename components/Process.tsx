'use client';

import { useEffect } from 'react';

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('#process .reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const steps = [
  {
    num: '01',
    title: 'Discovery & Strategy',
    desc: "We start with a deep-dive into your business goals, target audience, competitors, and technical requirements. I build a clear scope document and project roadmap — so we're aligned before a single line of code is written.",
  },
  {
    num: '02',
    title: 'Design & Prototyping',
    desc: "High-fidelity mockups in Figma — desktop, tablet, and mobile. I present 2 design directions for feedback before moving into development. You'll see exactly what you're getting before we build it.",
    delay: 'reveal-delay-1',
  },
  {
    num: '03',
    title: 'Development',
    desc: 'Clean, scalable code using the latest frameworks. I push to a staging URL so you can review progress in real-time. Weekly status updates, daily commits, and full transparency throughout the build.',
    delay: 'reveal-delay-2',
  },
  {
    num: '04',
    title: 'Testing & QA',
    desc: "Cross-browser testing, mobile QA, performance audits, security scanning, accessibility checks, and load testing. Nothing ships without a green Lighthouse score and your sign-off.",
  },
  {
    num: '05',
    title: 'Launch',
    desc: "Zero-downtime deployment to production. DNS configuration, SSL, CDN setup, analytics, and sitemap submission. Your site goes live exactly when you want it to.",
    delay: 'reveal-delay-1',
  },
  {
    num: '06',
    title: 'Support & Growth',
    desc: "30-day free bug fixing after launch. Optional retainer for ongoing updates, new features, performance monitoring, and growth optimization. I'm invested in your long-term success.",
    duration: 'Ongoing — flexible support packages available',
    delay: 'reveal-delay-2',
  },
];

export default function Process() {
  useReveal();

  return (
    <section id="process">
      <div className="section-inner">
        <div className="section-tag reveal">How It Works</div>
        <h2 className="section-title reveal">A Process Built<br />for Certainty</h2>
        <p className="section-desc reveal">No surprises. No delays. Just a proven system for delivering exceptional results.</p>

        <div
          style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: '4rem', position: 'relative' }}
        >
          {/* Vertical line */}
          <div aria-hidden="true" style={{ position: 'absolute', left: 28, top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom, transparent 0%, var(--border2) 10%, var(--border2) 90%, transparent 100%)' }} />

          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`reveal${step.delay ? ' ' + step.delay : ''}`}
              style={{ display: 'flex', gap: '2rem', padding: '2.5rem 0', position: 'relative', borderBottom: i < steps.length - 1 ? '1px solid var(--border)' : undefined, transition: 'all 0.3s' }}
            >
              <StepNum num={step.num} />
              <div style={{ paddingTop: '0.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text2)', maxWidth: 600, lineHeight: 1.7 }}>{step.desc}</p>
                {step.duration && (
                  <span style={{ display: 'inline-block', marginTop: '0.75rem', padding: '3px 10px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 100, fontSize: '0.75rem', color: 'var(--text3)' }}>
                    {step.duration}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #process .section-inner > div:last-child > div:first-child { display: none !important; }
        }
      `}</style>
    </section>
  );
}

function StepNum({ num }: { num: string }) {
  return (
    <div
      style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--bg)', border: '1px solid var(--border2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent2)', flexShrink: 0, zIndex: 1, transition: 'all 0.3s', position: 'relative', cursor: 'default' }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.background = 'var(--accent)';
        el.style.borderColor = 'var(--accent)';
        el.style.color = '#fff';
        el.style.boxShadow = '0 0 24px rgba(124,106,255,0.4)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.background = 'var(--bg)';
        el.style.borderColor = 'var(--border2)';
        el.style.color = 'var(--accent2)';
        el.style.boxShadow = '';
      }}
    >
      {num}
    </div>
  );
}

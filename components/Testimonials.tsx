'use client';

import { useEffect, useRef, useState } from 'react';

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
    document.querySelectorAll('#testimonials .reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const testimonials = [
  {
    text: 'Our new e-commerce site generated 3x revenue in the first month. The attention to performance and UX is unlike anything we\'ve seen from other developers. Every detail was considered.',
    name: 'Sarah Rahman',
    role: 'CEO, LuxeFashion Co.',
    avClass: 'av-1',
    avLabel: 'SR',
  },
  {
    text: 'Working with this team felt like having a senior engineering team in-house. They redesigned our SaaS platform and cut our churn by 40%. Worth every cent and more.',
    name: 'Marcus Thompson',
    role: 'CTO, TechVault SaaS',
    avClass: 'av-2',
    avLabel: 'MT',
  },
  {
    text: 'Our landing page conversion rate went from 2.1% to 8.7% after the redesign. The performance scores are perfect and our Google Ads cost dropped significantly. Outstanding work.',
    name: 'Aisha Khan',
    role: 'Marketing Director, Meridian Capital',
    avClass: 'av-3',
    avLabel: 'AK',
  },
  {
    text: 'Fast, communicative, and technically brilliant. Delivered a complex web app 2 weeks early. The code quality is exceptional — our engineers were genuinely impressed when they reviewed it.',
    name: 'James Parker',
    role: 'Product Manager, FlowOps Inc.',
    avClass: 'av-4',
    avLabel: 'JP',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useReveal();

  const scrollTo = (idx: number) => {
    setActiveIdx(idx);
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('.testimonial-card');
    const cardW = cards[0] ? cards[0].offsetWidth + 24 : 404;
    track.scrollTo({ left: idx * cardW, behavior: 'smooth' });
  };

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % testimonials.length;
        scrollTo(next);
        return next;
      });
    }, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <section id="testimonials" style={{ overflow: 'hidden' }}>
      <div className="section-inner">
        <div className="section-tag reveal">Client Stories</div>
        <h2 className="section-title reveal">What Clients Say</h2>

        <div
          ref={trackRef}
          style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', scrollbarWidth: 'none', marginTop: '3rem', paddingBottom: '0.5rem' }}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
              if (diff > 0) scrollTo(Math.min(activeIdx + 1, testimonials.length - 1));
              else scrollTo(Math.max(activeIdx - 1, 0));
            }
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card"
              style={{ flexShrink: 0, width: 380, padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(124,106,255,0.25)'; e.currentTarget.style.background = 'var(--surface2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--surface)'; }}
            >
              <div style={{ display: 'flex', gap: 4, marginBottom: '1rem', color: 'var(--gold2)', fontSize: '0.9rem' }}>★★★★★</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--accent)', opacity: 0.4, lineHeight: 1, marginBottom: '0.5rem' }}>&ldquo;</div>
              <p style={{ fontSize: '0.95rem', color: 'var(--text2)', lineHeight: 1.75, marginBottom: '1.5rem', fontStyle: 'italic' }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  className={t.avClass}
                  style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, fontFamily: 'var(--font-display)', flexShrink: 0 }}
                >
                  {t.avLabel}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text3)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: '2rem' }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              style={{ width: i === activeIdx ? 24 : 6, height: 6, borderRadius: i === activeIdx ? 3 : '50%', background: i === activeIdx ? 'var(--accent)' : 'var(--border2)', cursor: 'pointer', transition: 'all 0.3s', border: 'none', padding: 0 }}
            />
          ))}
        </div>
      </div>

      <style>{`
        #testimonials .testimonial-card { scroll-snap-align: start; }
        #testimonials div[style*="overflow-x"]::-webkit-scrollbar { display: none; }
        .av-1 { background: rgba(124,106,255,0.2); color: var(--accent2); }
        .av-2 { background: rgba(45,212,192,0.2); color: var(--teal); }
        .av-3 { background: rgba(212,168,67,0.2); color: var(--gold2); }
        .av-4 { background: rgba(240,98,146,0.2); color: var(--pink); }
        @media (max-width: 640px) {
          #testimonials .testimonial-card { width: calc(100vw - 3rem) !important; }
        }
      `}</style>
    </section>
  );
}

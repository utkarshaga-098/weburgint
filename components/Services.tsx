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
    document.querySelectorAll('#services .reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

type Service = {
  icon: string;
  iconClass: string;
  title: string;
  desc: string;
  features: string[];
  delay?: string;
};

const services: Service[] = [
  {
    icon: '🌐', iconClass: 'service-icon-1',
    title: 'Business Websites',
    desc: 'Professional websites that build trust, rank on Google, and turn visitors into customers.',
    features: ['Custom design & development', 'Mobile-first responsive', 'Lighthouse 95+ performance', 'CMS integration'],
  },
  {
    icon: '🛒', iconClass: 'service-icon-2',
    title: 'E-Commerce Stores',
    desc: 'High-converting online stores with seamless checkout, inventory management, and analytics.',
    features: ['Payment Gateway Integration', 'Inventory & order management', 'Abandoned cart recovery', 'Multi-currency support'],
    delay: 'reveal-delay-1',
  },
  {
    icon: '⚡', iconClass: 'service-icon-3',
    title: 'Landing Pages',
    desc: 'Laser-focused landing pages engineered to maximize your ad spend ROI and lead generation.',
    features: ['A/B testing ready', 'Sub-2s load times', 'Lead capture forms', 'Analytics & heatmaps'],
    delay: 'reveal-delay-2',
  },
  {
    icon: '🤖', iconClass: 'service-icon-5',
    title: 'Automation Solutions',
    desc: 'Cut operational costs with intelligent automations, webhooks, and workflow integrations.',
    features: ['Zapier & Make integrations', 'Custom webhook systems', 'Email & CRM automation', 'Reporting pipelines'],
    delay: 'reveal-delay-1',
  },
  {
    icon: '📊', iconClass: 'service-icon-6',
    title: 'Dashboard Development',
    desc: 'Data-rich dashboards and admin panels that give your team real-time visibility and control.',
    features: ['Real-time data visualization', 'Role-based access control', 'Export & reporting', 'Mobile responsive'],
    delay: 'reveal-delay-2',
  },
  {
    icon: '🔄', iconClass: 'service-icon-7',
    title: 'Website Redesign',
    desc: 'Transform your outdated website into a modern, fast, revenue-generating asset — zero downtime migration.',
    features: ['UX/UI audit & strategy', 'SEO preservation', 'Performance optimization', 'Content migration'],
  },
];

export default function Services() {
  useReveal();

  return (
    <section id="services">
      <div className="section-inner">
        <div className="section-tag reveal">What We Do</div>
        <h2 className="section-title reveal">Services Built for<br />Business Growth</h2>
        <p className="section-desc reveal">End-to-end web solutions — from strategy to deployment, optimized for results.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem', marginTop: '4rem' }}>
          {services.map((svc) => (
            <ServiceCard key={svc.title} svc={svc} />
          ))}
        </div>
      </div>

      <style>{`
        .service-icon-1 { background: rgba(124,106,255,0.12); color: var(--accent2); border: 1px solid rgba(124,106,255,0.2); }
        .service-icon-2 { background: rgba(45,212,192,0.12); color: var(--teal); border: 1px solid rgba(45,212,192,0.2); }
        .service-icon-3 { background: rgba(212,168,67,0.12); color: var(--gold2); border: 1px solid rgba(212,168,67,0.2); }
        .service-icon-5 { background: rgba(124,106,255,0.12); color: var(--accent3); border: 1px solid rgba(124,106,255,0.2); }
        .service-icon-6 { background: rgba(45,212,192,0.12); color: var(--teal); border: 1px solid rgba(45,212,192,0.2); }
        .service-icon-7 { background: rgba(212,168,67,0.12); color: var(--gold); border: 1px solid rgba(212,168,67,0.2); }
        @media (max-width: 640px) { #services .section-inner > div:last-child { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function ServiceCard({ svc }: { svc: Service }) {
  return (
    <div
      className={`reveal${svc.delay ? ' ' + svc.delay : ''}`}
      style={{ padding: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', cursor: 'pointer', transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)', position: 'relative', overflow: 'hidden' }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = 'rgba(124,106,255,0.25)';
        el.style.transform = 'translateY(-4px)';
        el.style.background = 'rgba(255,255,255,0.06)';
        el.style.boxShadow = '0 20px 50px rgba(0,0,0,0.3)';
        const bar = el.querySelector<HTMLElement>('.svc-top-bar');
        if (bar) bar.style.transform = 'scaleX(1)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = 'var(--border)';
        el.style.transform = '';
        el.style.background = 'var(--surface)';
        el.style.boxShadow = '';
        const bar = el.querySelector<HTMLElement>('.svc-top-bar');
        if (bar) bar.style.transform = 'scaleX(0)';
      }}
    >
      <div className="svc-top-bar" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, var(--accent) 0%, var(--teal) 100%)', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)' }} />
      <div className={`service-icon ${svc.iconClass}`} style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: '1.5rem' }}>
        {svc.icon}
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '0.6rem' }}>{svc.title}</h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.65, marginBottom: '1.25rem' }}>{svc.desc}</p>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {svc.features.map((f) => (
          <li key={f} style={{ fontSize: '0.82rem', color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, display: 'block' }} />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

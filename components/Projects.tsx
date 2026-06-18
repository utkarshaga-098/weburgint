'use client';

import { useEffect, useRef, useState } from 'react';
import Modal, { type ModalData } from './Modal';

const modalData: Record<string, ModalData> = {
  luxestore: {
    title: 'LuxeStore Platform',
    category: 'E-Commerce',
    mockClass: 'mock-ecom',
    mockLabel: 'LS',
    desc: 'A premium fashion e-commerce platform built for a high-end retailer targeting customers across India and Southeast Asia. The project required a visually luxurious experience with cutting-edge technical features including 3D product viewers using Three.js, augmented reality try-on via WebXR, and an AI recommendation engine trained on purchase history.',
    challenge: 'The client had an outdated Shopify store with <1% mobile conversion. We rebuilt from scratch on Next.js 15 with custom checkout flow, reducing cart abandonment by 62% and improving mobile conversion to 4.3%.',
    results: '3.1× revenue increase in month 1. Lighthouse score 98/100. Page load under 1.4s globally via CloudFront CDN.',
    tech: ['Next.js 15', 'TypeScript', 'Three.js', 'Stripe', 'Prisma', 'PostgreSQL', 'Redis', 'AWS S3', 'CloudFront'],
    year: '2024',
  },
  analytix: {
    title: 'Analytix Dashboard',
    category: 'E-Commerce',
    mockClass: 'mock-ecom',
    mockLabel: 'AX',
    desc: 'A real-time business intelligence SaaS platform used by marketing teams at 140+ companies. Features 50+ interactive chart types, team workspaces, automated PDF/Excel reporting, and a drag-and-drop dashboard builder.',
    challenge: 'Starting from a clunky legacy dashboard that took 8+ seconds to load reports, we architected a new data layer using TimescaleDB and Redis caching that delivers results in under 200ms for 95th percentile queries.',
    results: '12,000 active users at launch. NPS score of 74. Churn reduced by 40% over 3 months.',
    tech: ['React 18', 'TypeScript', 'D3.js', 'Node.js', 'GraphQL', 'TimescaleDB', 'Redis', 'BullMQ', 'AWS EC2'],
    year: '2024',
  },
  nextvault: {
    title: 'NextVault Finance',
    category: 'Landing Page',
    mockClass: 'mock-landing',
    mockLabel: 'NV',
    desc: 'An award-winning landing page for a Series A fintech startup raising a seed round and acquiring early customers. The page features full-page animated data visualizations, scroll-triggered storytelling, and a multi-step lead funnel.',
    challenge: 'The client was spending ₹3L/month on Google Ads to a generic template page converting at 1.8%. We designed and built a custom high-intent landing page optimized for the specific ad keywords.',
    results: 'Conversion rate improved from 1.8% to 8.7%. CPC dropped by 31%. Featured on Awwwards and CSS Design Awards.',
    tech: ['Next.js', 'GSAP', 'Framer Motion', 'TypeScript', 'TailwindCSS', 'Vercel Edge'],
    year: '2024',
  },
  flowo: {
    title: 'SkinLytics',
    category: 'Web Application',
    mockClass: 'mock-app',
    mockLabel: 'FW',
    desc: 'An AI-powered project management tool for teams. Features real-time collaboration via WebSockets, offline-first PWA, smart deadline suggestions using ML, and deep integrations with Slack, GitHub, and Jira.',
    challenge: 'Building a real-time collaborative tool that works offline and syncs gracefully when reconnected — while maintaining consistent state across devices — required a robust CRDT-based sync engine.',
    results: '12,000+ active teams. 4.8/5 App Store rating. Used by teams across 28 countries.',
    tech: ['React', 'TypeScript', 'Node.js', 'WebSocket', 'PostgreSQL', 'Redis', 'BullMQ', 'OpenAI API', 'AWS'],
    year: '2023–2024',
  },
  commandhub: {
    title: 'CommandHub Admin',
    category: 'Enterprise Dashboard',
    mockClass: 'mock-dash',
    mockLabel: 'CH',
    desc: 'A high-performance operations dashboard managing 2M+ daily events for a logistics company. Features real-time fleet tracking, exception management, SLA monitoring, and custom alerting workflows.',
    challenge: 'The system needed to ingest and visualize high-frequency telemetry data from 8,000+ vehicles in real time without memory leaks or rendering bottlenecks.',
    results: 'Reduced operational response time from 4.2 min to 47 seconds. Dashboard handles 2M+ events/day with <100ms latency.',
    tech: ['Next.js', 'React Query', 'GraphQL Subscriptions', 'TimescaleDB', 'Apache Kafka', 'Redis Streams', 'AWS'],
    year: '2023',
  },
  meridian: {
    title: 'Meridian Capital',
    category: 'Landing Page',
    mockClass: 'mock-landing',
    mockLabel: 'MR',
    desc: 'A premium corporate website for a ₹16,000 Cr investment management firm. Multilingual (EN/HI/ZH), WCAG AA accessible, SEBI-compliant content management, and integrated investor portal.',
    challenge: 'Strict regulatory compliance requirements, multi-jurisdiction content rules, and the need for the site to convey institutional trust while feeling modern and approachable to HNI investors.',
    results: 'Flagship site for 3 major fund launches. Time-on-site increased by 2.4×. Board and investor reception exceeded expectations.',
    tech: ['Next.js 15', 'Contentful CMS', 'i18n', 'TypeScript', 'TailwindCSS', 'Prisma', 'AWS CloudFront'],
    year: '2024',
  },
};

type Project = {
  key: string;
  category: string;
  catLabel: string;
  catClass: string;
  mockClass: string;
  mockLabel: string;
  title: string;
  desc: string;
  tech: string[];
  delay?: string;
};

const projects: Project[] = [
  { key: 'luxestore', category: 'ecom', catLabel: 'E-Commerce', catClass: 'cat-ecom', mockClass: 'mock-ecom', mockLabel: 'LS', title: 'ElderShield', desc: 'High-end fashion e-commerce with 3D product viewers, AR try-on, and personalized AI recommendations.', tech: ['Next.js', 'Stripe', 'Three.js', 'Prisma'] },
  { key: 'analytix', category: 'ecom', catLabel: 'E-Commerce', catClass: 'cat-ecom', mockClass: 'mock-ecom', mockLabel: 'AX', title: 'M Magical Collection', desc: 'Real-time business intelligence platform with 50+ chart types, team collaboration, and automated reporting.', tech: ['React', 'D3.js', 'PostgreSQL', 'Redis'], delay: 'reveal-delay-1' },
  { key: 'nextvault', category: 'landing', catLabel: 'Blog Site', catClass: 'cat-landing', mockClass: 'mock-landing', mockLabel: 'NV', title: 'Unveil Educational Insights', desc: 'Award-winning fintech landing page with animated data visualizations and 94% conversion rate improvement.', tech: ['Next.js', 'GSAP', 'Framer'], delay: 'reveal-delay-2' },
  { key: 'flowo', category: 'app', catLabel: 'Web App', catClass: 'cat-app', mockClass: 'mock-app', mockLabel: 'FW', title: 'Flowo Productivity', desc: 'AI-powered project management tool used by 12,000+ teams. Real-time sync, offline support, and smart scheduling.', tech: ['React', 'Node.js', 'WebSocket', 'AI/ML'] },
  { key: 'commandhub', category: 'landing', catLabel: 'Landing-Page', catClass: 'cat-landing', mockClass: 'mock-landing', mockLabel: 'CH', title: 'Event-Invitation Landing Page', desc: 'Enterprise operations dashboard managing 2M+ daily events with real-time monitoring and alert systems.', tech: ['Next.js', 'GraphQL', 'TimescaleDB'], delay: 'reveal-delay-1' },
  { key: 'meridian', category: 'landing', catLabel: 'Corporate', catClass: 'cat-landing', mockClass: 'mock-landing', mockLabel: 'MR', title: 'Grafest 2026', desc: 'Premium corporate website for a $2B investment firm. Multilingual, fully accessible, and compliant with WCAG AA.', tech: ['Next.js', 'Contentful', 'i18n'], delay: 'reveal-delay-2' },
];

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'ecom', label: 'E-Commerce' },
  { value: 'saas', label: 'SaaS' },
  { value: 'landing', label: 'Landing' },
  { value: 'app', label: 'App' },
];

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
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (key: string) => void }) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = ((e.clientY - cy) / rect.height) * -12;
    const ry = ((e.clientX - cx) / rect.width) * 12;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    card.style.transition = 'transform 0.1s, border-color 0.4s, box-shadow 0.4s, background 0.4s';
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.4s, box-shadow 0.4s, background 0.4s';
  };

  return (
    <article
      ref={cardRef}
      className={`project-card reveal${project.delay ? ' ' + project.delay : ''}`}
      data-category={project.category}
      tabIndex={0}
      onClick={() => onOpen(project.key)}
      onKeyDown={(e) => { if (e.key === 'Enter') onOpen(project.key); }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', overflow: 'hidden', cursor: 'pointer', transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      <div style={{ height: 220, position: 'relative', overflow: 'hidden' }}>
        <div className={`mock-img ${project.mockClass}`} style={{ transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)' }}>{project.mockLabel}</div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(5,5,8,0.9) 100%)', zIndex: 1 }} />
      </div>
      <span className={`project-card-category ${project.catClass}`} style={{ position: 'absolute', top: 14, left: 14, padding: '4px 12px', borderRadius: 100, fontSize: '0.72rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500, zIndex: 2, backdropFilter: 'blur(8px)' }}>
        {project.catLabel}
      </span>
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: '0.5rem' }}>{project.title}</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.6, marginBottom: '1rem' }}>{project.desc}</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          {project.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="#" onClick={(e) => e.preventDefault()} style={{ flex: 1, padding: '8px 0', background: 'rgba(124,106,255,0.12)', border: '1px solid rgba(124,106,255,0.25)', borderRadius: 8, color: 'var(--accent2)', fontSize: '0.82rem', textAlign: 'center', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'all 0.2s' }}>
            ↗ Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openKey, setOpenKey] = useState<string | null>(null);

  useReveal();

  const filtered = projects.filter(p => activeFilter === 'all' || p.category === activeFilter);

  return (
    <section id="projects" style={{ overflow: 'hidden' }}>
      <div className="section-inner">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <div className="section-tag reveal">Selected Work</div>
            <h2 className="section-title reveal">Projects That<br />Drive Results</h2>
            <p className="section-desc reveal">From startups to enterprises — every project built for performance and conversion.</p>
          </div>
          <div className="reveal" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {FILTERS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setActiveFilter(value)}
                style={{ padding: '6px 16px', background: activeFilter === value ? 'var(--accent)' : 'transparent', border: `1px solid ${activeFilter === value ? 'var(--accent)' : 'var(--border)'}`, color: activeFilter === value ? '#fff' : 'var(--text2)', borderRadius: 100, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-body)', letterSpacing: '0.02em' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {filtered.map((p) => (
            <ProjectCard key={p.key} project={p} onOpen={setOpenKey} />
          ))}
        </div>
      </div>

      <Modal
        data={openKey ? modalData[openKey] : null}
        onClose={() => setOpenKey(null)}
      />

      <style>{`
        .project-card-category.cat-ecom { background: rgba(45,212,192,0.15); color: var(--teal); border: 1px solid rgba(45,212,192,0.25); }
        .project-card-category.cat-saas { background: rgba(124,106,255,0.15); color: var(--accent2); border: 1px solid rgba(124,106,255,0.25); }
        .project-card-category.cat-landing { background: rgba(212,168,67,0.15); color: var(--gold2); border: 1px solid rgba(212,168,67,0.25); }
        .project-card-category.cat-app { background: rgba(240,98,146,0.15); color: var(--pink); border: 1px solid rgba(240,98,146,0.25); }
        .project-card:hover { border-color: rgba(124,106,255,0.35) !important; box-shadow: 0 0 0 1px rgba(124,106,255,0.15), 0 24px 60px rgba(0,0,0,0.4), 0 0 80px rgba(124,106,255,0.08) !important; }
        @media (max-width: 640px) { .section-inner > div:first-child + div { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

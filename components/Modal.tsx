'use client';

import { useEffect } from 'react';

export type ModalData = {
  title: string;
  category: string;
  mockClass: string;
  mockLabel: string;
  desc: string;
  challenge: string;
  results: string;
  tech: string[];
  year: string;
};

type Props = {
  data: ModalData | null;
  onClose: () => void;
};

export default function Modal({ data, onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = data ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [data]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        opacity: data ? 1 : 0,
        pointerEvents: data ? 'all' : 'none',
        transition: 'opacity 0.3s',
      }}
    >
      <div
        style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border2)',
          borderRadius: 'var(--r2)',
          maxWidth: 680,
          width: '100%',
          maxHeight: '85vh',
          overflowY: 'auto',
          transform: data ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(10px)',
          transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* Header */}
        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: 'var(--bg2)', zIndex: 1 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800 }}>{data?.title}</h3>
          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', transition: 'all 0.2s' }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        {data && (
          <div style={{ padding: '2rem' }}>
            <div style={{ height: 240, borderRadius: 'var(--r)', overflow: 'hidden', marginBottom: '1.5rem' }}>
              <div className={`mock-img ${data.mockClass}`} style={{ height: '100%', fontSize: '3rem' }}>{data.mockLabel}</div>
            </div>

            {[
              { label: 'About This Project', text: data.desc, color: 'var(--text2)' },
              { label: 'The Challenge', text: data.challenge, color: 'var(--text2)' },
              { label: 'Results', text: data.results, color: 'var(--teal)' },
            ].map(({ label, text, color }) => (
              <div key={label}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '0.75rem', marginTop: '1.5rem' }}>{label}</div>
                <p style={{ fontSize: '0.9rem', color, lineHeight: 1.75 }}>{text}</p>
              </div>
            ))}

            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '0.75rem', marginTop: '1.5rem' }}>Technology Stack</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {data.tech.map((t) => (
                <span key={t} className="tech-tag" style={{ fontSize: '0.8rem', padding: '5px 12px' }}>{t}</span>
              ))}
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <a href="#contact" className="btn-primary" onClick={onClose} style={{ fontSize: '0.875rem', padding: '0.75rem 1.5rem' }}>
                Build Something Similar
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

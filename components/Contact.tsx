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
    document.querySelectorAll('#contact .reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

type ToastState = { msg: string; icon: string; visible: boolean };

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', requirements: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<ToastState>({ msg: '', icon: '✅', visible: false });

  useReveal();

  const showToast = (msg: string, icon = '✅') => {
    setToast({ msg, icon, visible: true });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 4500);
  };

  const handleSubmit = () => {
    if (!form.name.trim()) { showToast('Please enter your name.', '⚠️'); return; }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { showToast('Please enter a valid email.', '⚠️'); return; }
    if (!form.requirements.trim()) { showToast('Please describe your project.', '⚠️'); return; }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      showToast(`Thanks ${form.name}! I'll be in touch within 24 hours. 🚀`);
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '0.75rem 1rem',
    background: 'var(--bg)', border: '1px solid var(--border)',
    borderRadius: 8, color: 'var(--text)', fontFamily: 'var(--font-body)',
    fontSize: '0.9rem', fontWeight: 300, outline: 'none', transition: 'all 0.2s',
    appearance: 'none', WebkitAppearance: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: '0.8rem', letterSpacing: '0.04em',
    textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '0.5rem', fontWeight: 500,
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = 'rgba(124,106,255,0.5)';
    e.target.style.background = 'rgba(124,106,255,0.04)';
    e.target.style.boxShadow = '0 0 0 3px rgba(124,106,255,0.08)';
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = 'var(--border)';
    e.target.style.background = 'var(--bg)';
    e.target.style.boxShadow = '';
  };

  return (
    <section id="contact" style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg3) 100%)' }}>
      <div className="section-inner">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }} className="contact-grid">
          {/* Info */}
          <div>
            <div className="section-tag reveal">Get In Touch</div>
            <h2 className="reveal" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem', lineHeight: 1.1 }}>
              Let&apos;s Build Something<br />
              <span style={{ background: 'linear-gradient(135deg, var(--accent), var(--teal))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Exceptional</span>
            </h2>
            <p className="reveal" style={{ color: 'var(--text2)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
              Ready to transform your online presence? Whether you&apos;re launching something new or upgrading what you have, let&apos;s talk about making it world-class.
            </p>
            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: '📧', text: 'hello@devstudio.io' },
                { icon: '📞', text: 'Available 9am–6pm IST' },
                { icon: '⏱️', text: 'Response within 24 hours' },
                { icon: '🌍', text: 'Remote-first — working globally' },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text2)', fontSize: '0.9rem' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(124,106,255,0.1)', border: '1px solid rgba(124,106,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{icon}</div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="reveal" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', padding: '2.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {([
                { id: 'fname', label: 'Name *', type: 'text', key: 'name', placeholder: 'Your name', autoComplete: 'name' },
                { id: 'femail', label: 'Email *', type: 'email', key: 'email', placeholder: 'your@email.com', autoComplete: 'email' },
              ] as const).map((f) => (
                <div key={f.id} style={{ marginBottom: '1.25rem' }}>
                  <label htmlFor={f.id} style={labelStyle}>{f.label}</label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {([
                { id: 'fphone', label: 'Phone', type: 'tel', key: 'phone', placeholder: '+91 98765 43210', autoComplete: 'tel' },
                { id: 'fcompany', label: 'Company', type: 'text', key: 'company', placeholder: 'Company name', autoComplete: 'organization' },
              ] as const).map((f) => (
                <div key={f.id} style={{ marginBottom: '1.25rem' }}>
                  <label htmlFor={f.id} style={labelStyle}>{f.label}</label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    value={form[f.key as keyof typeof form]}
                    onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={onFocus}
                    onBlur={onBlur}
                  />
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="fservice" style={labelStyle}>Service Needed</label>
              <select
                id="fservice"
                value={form.service}
                onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                style={{ ...inputStyle }}
                onFocus={onFocus}
                onBlur={onBlur}
              >
                <option value="">Select a service...</option>
                {['Business Website', 'E-Commerce Store', 'Landing Page', 'Custom Web App', 'Automation Solution', 'Dashboard', 'Website Redesign', 'Other'].map((s) => (
                  <option key={s} value={s.toLowerCase().replace(/ /g, '_')} style={{ background: '#000' }}>{s}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="frequirements" style={labelStyle}>Project Requirements *</label>
              <textarea
                id="frequirements"
                placeholder="Tell me about your project — goals, timeline, budget range, and any specific requirements..."
                value={form.requirements}
                onChange={(e) => setForm((p) => ({ ...p, requirements: e.target.value }))}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                onFocus={onFocus}
                onBlur={onBlur}
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting}
              style={{ width: '100%', padding: '0.875rem', background: submitted ? 'var(--teal)' : '#000', color: '#fff', border: 'none', borderRadius: 8, fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, cursor: submitting ? 'not-allowed' : 'pointer', letterSpacing: '0.01em', transition: 'all 0.25s', marginTop: '0.5rem' }}
            >
              {submitting ? 'Sending...' : submitted ? '✓ Message Sent!' : 'Send Message →'}
            </button>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={toast.visible ? 'toast show' : 'toast'}
        role="status"
        aria-live="polite"
      >
        <span>{toast.icon}</span>
        <span>{toast.msg}</span>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
        @media (max-width: 640px) {
          .contact-grid > div:last-child > div:first-child,
          .contact-grid > div:last-child > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

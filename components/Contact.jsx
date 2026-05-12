// Contact + Footer
function Contact() {
  const { t, lang } = useLang();
  return (
    <section id="contact" data-screen-label="07 Contact" style={{ background: 'var(--bg)', padding: 'clamp(60px, 8vw, 140px) clamp(16px, 3vw, 48px) 40px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ background: 'linear-gradient(180deg, #14110d 0%, #0e0c0a 100%)', borderRadius: 'clamp(16px, 2vw, 32px)', border: '1px solid var(--line-strong)', padding: 'clamp(40px, 7vw, 100px) clamp(24px, 4vw, 72px)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: 700, height: 700, background: 'radial-gradient(circle, rgba(217,119,87,0.18), transparent 60%)', pointerEvents: 'none' }} />
          <div className="bg-noise" style={{ position: 'absolute', inset: 0, opacity: 0.18, pointerEvents: 'none' }} />

          <FadeUp>
            <div className="chip" style={{ marginBottom: 28 }}>
              <span className="dot" /> {t('contact.label')}
            </div>
          </FadeUp>

          <h2 style={{ fontSize: 'clamp(48px, 9vw, 180px)', lineHeight: 0.9, letterSpacing: '-0.05em', fontWeight: 500, margin: 0, color: 'var(--cream)', maxWidth: 1200, position: 'relative' }}>
            <WordsPullUpMultiStyle
              segments={[
                { text: t('contact.heading1'), italic: false },
                { text: ' ' + t('contact.heading2'), italic: true, className: 'font-serif' },
              ]}
            />
          </h2>

          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, position: 'relative' }}>
            <FadeUp delay={0.2}>
              <p style={{ color: 'var(--cream-soft)', fontSize: 16, lineHeight: 1.6, margin: 0, maxWidth: 520 }}>
                {t('contact.desc')}
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <a href="mailto:alvarofernandezcanle@gmail.com" {...useCursorHover()}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, background: 'var(--cream)', color: '#000', borderRadius: 9999, padding: '8px 8px 8px 24px', textDecoration: 'none', fontSize: 15, fontWeight: 600, transition: 'gap 0.3s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.gap = '24px'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.gap = '16px'; }}>
                  <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888' }}>{t('contact.cta_mail')}</span>
                    <span>alvarofernandezcanle@gmail.com</span>
                  </span>
                  <span style={{ width: 44, height: 44, background: '#000', color: 'var(--cream)', borderRadius: 9999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </span>
                </a>
                <a href="tel:+34654712533" {...useCursorHover()}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, background: 'transparent', color: 'var(--cream)', borderRadius: 9999, padding: '8px 8px 8px 24px', textDecoration: 'none', fontSize: 15, fontWeight: 500, border: '1px solid var(--line-strong)', transition: 'border-color 0.3s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--line-strong)'; }}>
                  <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                    <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream-faint)' }}>{t('contact.cta_phone')}</span>
                    <span>+34 654 71 25 33</span>
                  </span>
                  <span style={{ width: 44, height: 44, background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: 9999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--accent)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </span>
                </a>
                <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream-faint)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 6, height: 6, background: '#7BA68D', borderRadius: 9999, boxShadow: '0 0 8px #7BA68D' }} />
                  {t('contact.reply')}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ marginTop: 32, padding: '24px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--cream-faint)' }}>
          <span>© 2026 Alfercan Studio</span>
          <span>{t('footer.made')}</span>
          <span>{t('footer.rights')}</span>
        </footer>
      </div>
    </section>
  );
}

window.Contact = Contact;

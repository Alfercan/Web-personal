// Services
const { motion: M3 } = window.FramerMotion;

function Services() {
  const { t, lang } = useLang();
  const items = t('services.items');
  return (
    <section id="services" data-screen-label="03 Services" style={{ background: 'var(--bg)', padding: 'clamp(60px, 8vw, 140px) clamp(16px, 3vw, 48px)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 48 }}>
          <div>
            <FadeUp>
              <div className="chip" style={{ marginBottom: 20 }}>
                <span className="dot" /> {t('services.label')}
              </div>
            </FadeUp>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 72px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, margin: 0, color: 'var(--cream)' }}>
              <WordsPullUpMultiStyle
                segments={[
                  { text: t('services.heading1'), italic: false },
                  { text: ' ' + t('services.heading2'), italic: true, className: 'font-serif' },
                ]}
              />
            </h2>
          </div>
          <FadeUp delay={0.2}>
            <p style={{ maxWidth: 360, color: 'var(--cream-soft)', fontSize: 14, lineHeight: 1.5, margin: 0 }}>
              {t('services.sub')}
            </p>
          </FadeUp>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {items.map((it, i) => (
            <FadeUp key={it.n} delay={i * 0.12} className="hover-float">
              <div {...useCursorHover()} style={{ background: 'var(--bg-card)', borderRadius: 20, border: '1px solid var(--line)', padding: 28, height: '100%', display: 'flex', flexDirection: 'column', gap: 20, position: 'relative', overflow: 'hidden', minHeight: 460 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span className="font-serif" style={{ fontSize: 56, color: 'var(--accent)', lineHeight: 0.9 }}>{it.n}</span>
                  <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream-faint)' }}>Service</span>
                </div>
                <div>
                  <h3 style={{ fontSize: 28, lineHeight: 1.1, margin: 0, color: 'var(--cream)', fontWeight: 500 }}>{it.name}</h3>
                  <p className="font-serif" style={{ marginTop: 8, marginBottom: 0, fontSize: 18, color: 'var(--accent)', opacity: 0.85 }}>{it.tagline}</p>
                </div>
                <p style={{ color: 'var(--cream-soft)', fontSize: 14, lineHeight: 1.55, margin: 0 }}>{it.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto', borderTop: '1px solid var(--line)', paddingTop: 16 }}>
                  {it.bullets.map((b, j) => (
                    <li key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13, color: 'var(--cream)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: 'var(--accent)', marginTop: 2, flexShrink: 0 }}>
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.4}>
          <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center' }}>
            <a href="#contact" {...useCursorHover()}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'transparent', color: 'var(--cream)', borderRadius: 9999, padding: '14px 26px', textDecoration: 'none', fontSize: 14, fontWeight: 500, border: '1px solid var(--line-strong)', transition: 'background 0.3s' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-soft)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--line-strong)'; }}>
              {t('services.cta')}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

window.Services = Services;

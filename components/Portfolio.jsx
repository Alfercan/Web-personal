// Portfolio (placeholder cases)
const { motion: M4 } = window.FramerMotion;

function Portfolio() {
  const { t, lang } = useLang();
  const projects = window.ALFERCAN_PROJECTS;

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  }

  return (
    <section id="work" data-screen-label="04 Portfolio" style={{ background: 'var(--bg)', padding: 'clamp(60px, 8vw, 140px) clamp(16px, 3vw, 48px)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 48 }}>
          <div>
            <FadeUp>
              <div className="chip" style={{ marginBottom: 20 }}>
                <span className="dot" /> {t('portfolio.label')}
              </div>
            </FadeUp>
            <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 72px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, margin: 0, color: 'var(--cream)' }}>
              <WordsPullUpMultiStyle
                segments={[
                  { text: t('portfolio.heading1'), italic: false },
                  { text: ' ' + t('portfolio.heading2'), italic: true, className: 'font-serif' },
                ]}
              />
            </h2>
          </div>
          <FadeUp delay={0.2}>
            <p style={{ maxWidth: 380, color: 'var(--cream-soft)', fontSize: 14, lineHeight: 1.5, margin: 0 }}>
              {t('portfolio.sub')}
            </p>
          </FadeUp>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12 }}>
          {projects.map((p, i) => (
            <FadeUp key={p.id} delay={(i % 3) * 0.08}>
              <a href="#contact" {...useCursorHover()} onMouseMove={onMove}
                className="project-card"
                style={{ display: 'block', borderRadius: 18, overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--bg-card)', textDecoration: 'none', position: 'relative', minHeight: 340 }}>
                <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', background: '#0d0d0d' }}>
                  <div className="img-wrap placeholder-image" data-label={`// ${p.tag[lang]} · ${p.year}`} style={{ position: 'absolute', inset: 0 }}>
                    {/* Composition hint */}
                    <svg viewBox="0 0 400 300" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.5 }}>
                      <rect x="40" y="60" width="320" height="180" fill="none" stroke="rgba(232,226,213,0.18)" strokeDasharray="4 4" />
                      <text x="200" y="160" textAnchor="middle" fontFamily="Courier New" fontSize="11" fill="rgba(232,226,213,0.4)" letterSpacing="2">CASE STUDY · {String(i+1).padStart(2,'0')}</text>
                    </svg>
                  </div>
                  <div className="reveal" />
                </div>
                <div style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream-faint)', marginBottom: 6 }}>
                      {String(i+1).padStart(2,'0')} · {p.tag[lang]} · {p.year}
                    </div>
                    <h3 style={{ fontSize: 20, margin: 0, fontWeight: 500, color: 'var(--cream)', lineHeight: 1.2 }}>{p.label[lang]}</h3>
                  </div>
                  <span className="arrow" style={{ width: 42, height: 42, borderRadius: 9999, background: 'rgba(232,226,213,0.06)', border: '1px solid var(--line-strong)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--cream)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: 'rotate(-45deg)' }}><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <div style={{ marginTop: 48, textAlign: 'center', fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--cream-soft)' }}>
            <a href="#contact" {...useCursorHover()} style={{ color: 'var(--accent)', textDecoration: 'none', borderBottom: '1px solid var(--accent)', paddingBottom: 4 }}>
              {t('portfolio.contact_cta')} →
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

window.Portfolio = Portfolio;

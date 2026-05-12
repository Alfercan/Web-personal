// Testimonials — marquee + cards
function Testimonials() {
  const { t, lang } = useLang();
  const items = window.ALFERCAN_TESTIMONIALS;
  return (
    <section data-screen-label="06 Testimonials" style={{ background: 'var(--bg)', padding: 'clamp(60px, 8vw, 140px) 0' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 clamp(16px, 3vw, 48px)' }}>
        <FadeUp>
          <div className="chip" style={{ marginBottom: 20 }}>
            <span className="dot" /> {t('testimonials.label')}
          </div>
        </FadeUp>
        <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.02em', fontWeight: 400, margin: 0, color: 'var(--cream)', maxWidth: 900 }}>
          <WordsPullUp text={t('testimonials.heading')} />
        </h2>
      </div>

      {/* Marquee row */}
      <div style={{ marginTop: 56, overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
        <div className="marquee" style={{ gap: 16, padding: '0 8px' }}>
          {[...items, ...items, ...items].map((q, i) => (
            <figure key={i} style={{ flex: '0 0 auto', width: 'clamp(280px, 26vw, 460px)', background: 'var(--bg-card)', border: '1px solid var(--line)', borderRadius: 20, padding: 28, margin: '0 8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 260 }}>
              <svg width="28" height="22" viewBox="0 0 28 22" fill="none" style={{ color: 'var(--accent)' }}>
                <path d="M0 22V12C0 5.5 4 1 11 0v4c-3.5 1-5.5 3.5-5.5 6.5H10v11H0zm17 0V12c0-6.5 4-11 11-12v4c-3.5 1-5.5 3.5-5.5 6.5H27v11H17z" fill="currentColor"/>
              </svg>
              <blockquote className="font-serif" style={{ margin: 0, fontSize: 22, lineHeight: 1.3, color: 'var(--cream)' }}>
                &ldquo;{q.quote[lang]}&rdquo;
              </blockquote>
              <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                <span style={{ color: 'var(--cream)' }}>{q.who}</span>
                <span style={{ color: 'var(--cream-faint)' }}>{q.where[lang]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Testimonials = Testimonials;

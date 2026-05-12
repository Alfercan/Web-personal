// About
const { motion: M2 } = window.FramerMotion;

function About() {
  const { t, lang } = useLang();
  return (
    <section id="studio" data-screen-label="02 About" style={{ background: 'var(--bg)', padding: 'clamp(60px, 8vw, 140px) clamp(16px, 3vw, 48px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ background: 'var(--bg-card)', borderRadius: 'clamp(16px, 2vw, 32px)', border: '1px solid var(--line)', padding: 'clamp(40px, 6vw, 96px) clamp(24px, 4vw, 64px)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          {/* Subtle terracotta glow */}
          <div style={{ position: 'absolute', top: '20%', left: '50%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(217,119,87,0.08), transparent 60%)', transform: 'translateX(-50%)', pointerEvents: 'none' }} />

          <FadeUp>
            <div className="chip" style={{ marginBottom: 28 }}>
              <span className="dot" /> {t('about.label')}
            </div>
          </FadeUp>

          <h2 style={{ fontSize: 'clamp(28px, 4.5vw, 64px)', lineHeight: 1.05, letterSpacing: '-0.02em', fontWeight: 400, margin: 0, color: 'var(--cream)', maxWidth: 1000, marginInline: 'auto' }}>
            <WordsPullUpMultiStyle
              segments={[
                { text: t('about.heading1'), italic: false },
                { text: t('about.heading2'), italic: true, className: 'font-serif' },
                { text: t('about.heading3'), italic: false },
              ]}
            />
          </h2>

          <div style={{ height: 'clamp(40px, 6vw, 80px)' }} />

          <div style={{ maxWidth: 720, margin: '0 auto', fontSize: 'clamp(14px, 1.05vw, 18px)', lineHeight: 1.6, color: 'var(--cream-soft)' }}>
            <ScrollLetters text={t('about.body')} />
          </div>

          {/* Stats */}
          <FadeUp delay={0.2}>
            <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
              {[
                { num: '20+', label: lang === 'es' ? 'Clientes' : 'Clients' },
                { num: '1', label: lang === 'es' ? 'Año freelance' : 'Year freelance' },
                { num: '∞', label: lang === 'es' ? 'Por aprender' : 'To learn' },
              ].map((s, i) => (
                <div key={i} style={{ padding: '32px 16px', borderLeft: i > 0 ? '1px solid var(--line)' : 'none', textAlign: 'center' }}>
                  <div className="font-serif" style={{ fontSize: 'clamp(40px, 5vw, 72px)', color: 'var(--accent)', lineHeight: 0.9 }}>{s.num}</div>
                  <div style={{ marginTop: 10, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream-faint)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--cream-faint)' }}>
              <span>● {lang === 'es' ? 'Aficiones' : 'Hobbies'}</span>
              <span>· {lang === 'es' ? 'Videojuegos' : 'Video games'}</span>
              <span>· {lang === 'es' ? 'Fútbol' : 'Football'}</span>
              <span>· IA</span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

window.About = About;

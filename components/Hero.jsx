// Hero — Alfercan Studio
const { motion: M1 } = window.FramerMotion;
const { useRef: uR1, useEffect: uE1 } = React;

function Hero() {
  const { t, lang, setLang } = useLang();
  const videoRef = uR1(null);

  return (
    <section data-screen-label="01 Hero" className="hero" style={{ height: '100vh', padding: 'clamp(12px, 1.5vw, 24px)' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 'clamp(16px, 2vw, 32px)', overflow: 'hidden', background: '#000' }}>
        {/* Placeholder cinematic video */}
        <div className="placeholder-video" data-label="// VIDEO REEL · DROP HERE">
          {/* Animated atmosphere */}
          <M1.div
            style={{ position: 'absolute', inset: '-10%', background: 'radial-gradient(ellipse at 40% 40%, rgba(217,119,87,0.35), transparent 55%)' }}
            animate={{ x: ['0%', '6%', '-3%', '0%'], y: ['0%', '-4%', '5%', '0%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <M1.div
            style={{ position: 'absolute', inset: '-10%', background: 'radial-gradient(ellipse at 70% 70%, rgba(217,119,87,0.22), transparent 55%)' }}
            animate={{ x: ['0%', '-8%', '4%', '0%'], y: ['0%', '5%', '-3%', '0%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Silhouette layer hinting at content */}
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.65 }}>
            <defs>
              <linearGradient id="cloud" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#3a2a1f" stopOpacity="0.0" />
                <stop offset="1" stopColor="#0a0a0a" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path d="M0,520 Q200,420 400,500 T800,470 T1200,520 T1600,490 L1600,900 L0,900 Z" fill="url(#cloud)" />
            <path d="M0,640 Q300,580 600,620 T1200,640 T1600,620 L1600,900 L0,900 Z" fill="#0a0a0a" opacity="0.7" />
          </svg>
        </div>

        {/* Noise + gradient overlays */}
        <div className="noise-overlay" style={{ position: 'absolute', inset: 0, opacity: 0.55, mixBlendMode: 'overlay', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 30%, transparent 60%, rgba(0,0,0,0.7))', pointerEvents: 'none' }} />

        {/* Top bar: logo + navbar pill + lang switch */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '20px 24px', zIndex: 4 }}>
          {/* Logo */}
          <M1.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--cream)' }}>
            <span style={{ width: 8, height: 8, background: 'var(--accent)', borderRadius: 9999, boxShadow: '0 0 12px var(--accent)' }} />
            <span style={{ fontWeight: 700 }}>Alfercan</span>
            <span style={{ opacity: 0.5 }}>Studio</span>
          </M1.div>

          {/* Center pill nav */}
          <M1.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }}
            style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', background: '#000', borderBottomLeftRadius: 18, borderBottomRightRadius: 18, padding: '12px 22px', display: 'flex', gap: 28, fontSize: 12, letterSpacing: '0.04em', border: '1px solid var(--line)', borderTop: 'none' }}>
            {['studio','work','services','process','contact'].map((k) => (
              <a key={k} href={`#${k}`} {...useCursorHover()} style={{ color: 'rgba(232,224,204,0.75)', textDecoration: 'none', transition: 'color 0.3s' }}
                 onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--cream)'; document.body.classList.add('cursor-hover'); }}
                 onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(232,224,204,0.75)'; document.body.classList.remove('cursor-hover'); }}>
                {t(`nav.${k}`)}
              </a>
            ))}
          </M1.nav>

          {/* Lang switch */}
          <M1.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}
            style={{ display: 'flex', gap: 4, background: 'rgba(0,0,0,0.6)', border: '1px solid var(--line)', padding: 4, borderRadius: 9999, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <button key="es" onClick={() => setLang('es')} {...useCursorHover()}
              style={{ background: lang === 'es' ? 'var(--cream)' : 'transparent', color: lang === 'es' ? '#000' : 'var(--cream-soft)', border: 'none', padding: '6px 12px', borderRadius: 9999, fontWeight: 700, transition: 'all 0.25s' }}>es</button>
            <button key="en" onClick={() => setLang('en')} {...useCursorHover()}
              style={{ background: lang === 'en' ? 'var(--cream)' : 'transparent', color: lang === 'en' ? '#000' : 'var(--cream-soft)', border: 'none', padding: '6px 12px', borderRadius: 9999, fontWeight: 700, transition: 'all 0.25s' }}>en</button>
          </M1.div>
        </div>

        {/* Side rail markers */}
        <div style={{ position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%) rotate(-90deg)', transformOrigin: 'left center', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--cream-faint)', whiteSpace: 'nowrap', zIndex: 3 }}>
          {t('hero.tag')}
        </div>
        <div style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%) rotate(90deg)', transformOrigin: 'right center', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--cream-faint)', whiteSpace: 'nowrap', zIndex: 3 }}>
          {t('hero.loc')}
        </div>

        {/* Hero content */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 'clamp(20px, 3vw, 48px)', zIndex: 3 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 'clamp(16px, 2vw, 32px)', alignItems: 'end' }}>
            <div style={{ gridColumn: 'span 8' }}>
              <h1 style={{ fontSize: 'clamp(64px, 18vw, 320px)', lineHeight: 0.85, letterSpacing: '-0.06em', fontWeight: 500, margin: 0, color: 'var(--cream)' }}>
                <WordsPullUp text="Alfercan" className="" showAsterisk asteriskTip={t('hero.asteriskTip')} />
              </h1>
            </div>
            <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: 18, paddingBottom: 16 }}>
              <FadeUp delay={0.5}>
                <p style={{ color: 'var(--cream-soft)', fontSize: 'clamp(13px, 0.95vw, 16px)', lineHeight: 1.35, margin: 0, maxWidth: 360 }}>
                  {t('hero.desc')}
                </p>
              </FadeUp>
              <FadeUp delay={0.7}>
                <a href="#contact" {...useCursorHover()} className="group"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--cream)', color: '#000', borderRadius: 9999, padding: '6px 6px 6px 22px', textDecoration: 'none', fontSize: 15, fontWeight: 600, alignSelf: 'flex-start', transition: 'gap 0.3s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.gap = '16px'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.gap = '10px'; }}>
                  {t('hero.cta')}
                  <span style={{ width: 40, height: 40, background: '#000', color: 'var(--cream)', borderRadius: 9999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.3s' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </span>
                </a>
              </FadeUp>
            </div>
          </div>

          {/* Bottom meta strip */}
          <FadeUp delay={0.9}>
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid rgba(232,226,213,0.12)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--cream-faint)' }}>
              <span>● {t('hero.reel')}</span>
              <span>{t('hero.year')}</span>
              <span>v.01 — Álvaro Fernández</span>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;

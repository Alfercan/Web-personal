// Process
function Process() {
  const { t } = useLang();
  const steps = t('process.steps');
  return (
    <section id="process" data-screen-label="05 Process" style={{ background: 'var(--bg)', padding: 'clamp(60px, 8vw, 140px) clamp(16px, 3vw, 48px)', position: 'relative' }}>
      <div className="bg-noise" style={{ position: 'absolute', inset: 0, opacity: 0.12, pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div style={{ marginBottom: 56 }}>
          <FadeUp>
            <div className="chip" style={{ marginBottom: 20 }}>
              <span className="dot" /> {t('process.label')}
            </div>
          </FadeUp>
          <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 72px)', lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 500, margin: 0, color: 'var(--cream)', maxWidth: 900 }}>
            <WordsPullUpMultiStyle
              segments={[
                { text: t('process.heading1'), italic: false },
                { text: ' ' + t('process.heading2'), italic: true, className: 'font-serif' },
              ]}
            />
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {steps.map((s, i) => (
            <FadeUp key={s.n} delay={i * 0.08}>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(80px, 140px) 1fr minmax(200px, 460px)', gap: 'clamp(16px, 3vw, 48px)', padding: 'clamp(28px, 4vw, 48px) 0', borderTop: '1px solid var(--line)', alignItems: 'flex-start' }}>
                <div className="step-num" style={{ fontSize: 'clamp(48px, 6vw, 96px)' }}>{s.n}</div>
                <h3 style={{ fontSize: 'clamp(24px, 2.6vw, 40px)', margin: 0, fontWeight: 500, color: 'var(--cream)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>{s.title}</h3>
                <p style={{ margin: 0, color: 'var(--cream-soft)', fontSize: 14, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </FadeUp>
          ))}
          <div style={{ borderTop: '1px solid var(--line)' }} />
        </div>
      </div>
    </section>
  );
}

window.Process = Process;

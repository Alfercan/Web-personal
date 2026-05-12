// Shared animation primitives + language context for Alfercan Studio
const { motion, useInView, useScroll, useTransform, AnimatePresence } = window.FramerMotion || {};
const { useRef, useEffect, useState, createContext, useContext, useMemo } = React;

// -------- Language context --------
const LangContext = createContext({ lang: 'es', setLang: () => {}, t: (k) => k });

function LangProvider({ children, dict }) {
  const [lang, setLang] = useState(() => localStorage.getItem('alfercan-lang') || 'es');
  useEffect(() => { localStorage.setItem('alfercan-lang', lang); }, [lang]);
  const t = useMemo(() => (key) => {
    const path = key.split('.');
    let cur = dict[lang];
    for (const p of path) { cur = cur?.[p]; if (cur == null) return key; }
    return cur;
  }, [lang, dict]);
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}
const useLang = () => useContext(LangContext);

// -------- WordsPullUp --------
function WordsPullUp({ text, className = '', showAsterisk = false, asteriskTip = '', delay = 0, stagger = 0.08 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const words = text.split(' ');
  return (
    <span ref={ref} className={className} style={{ display: 'inline-flex', flexWrap: 'wrap' }}>
      {words.map((w, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.08em' }}>
            <motion.span
              style={{ display: 'inline-block', whiteSpace: 'pre' }}
              initial={{ y: '110%' }}
              animate={inView ? { y: 0 } : { y: '110%' }}
              transition={{ duration: 0.85, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
            >
              {isLast && showAsterisk ? (
                <span className="asterisk-host" key="ast">
                  <span key="w">{w}</span>
                  <span key="star" style={{ color: 'var(--accent)' }}>*</span>
                  <span key="tip" className="tip">{asteriskTip}</span>
                </span>
              ) : w}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

// -------- WordsPullUpMultiStyle --------
// segments: [{ text, className, italic }]
function WordsPullUpMultiStyle({ segments, className = '', delay = 0, stagger = 0.07 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  let idx = 0;
  return (
    <span ref={ref} className={className} style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'inherit' }}>
      {segments.map((seg, si) => {
        const words = seg.text.split(' ');
        return words.map((w, wi) => {
          const myIdx = idx++;
          return (
            <span key={`${si}-${wi}`} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: '0.1em' }}>
              <motion.span
                className={seg.className || ''}
                style={{ display: 'inline-block', whiteSpace: 'pre', fontStyle: seg.italic ? 'italic' : 'normal', fontFamily: seg.italic ? "'Instrument Serif', serif" : undefined, fontWeight: seg.italic ? 400 : undefined }}
                initial={{ y: '110%' }}
                animate={inView ? { y: 0 } : { y: '110%' }}
                transition={{ duration: 0.85, delay: delay + myIdx * stagger, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}{(si < segments.length - 1 || wi < words.length - 1) ? '\u00A0' : ''}
              </motion.span>
            </span>
          );
        });
      })}
    </span>
  );
}

// -------- ScrollReveal letters --------
function ScrollLetters({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.35'] });
  const chars = text.split('');
  return (
    <p ref={ref} className={className} style={{ display: 'inline-block' }}>
      {chars.map((c, i) => {
        const start = i / chars.length;
        const end = start + (1 / chars.length) * 4;
        const opacity = useTransform(scrollYProgress, [Math.max(0, start - 0.05), Math.min(1, end)], [0.18, 1]);
        return (
          <motion.span key={i} style={{ opacity, display: 'inline-block', whiteSpace: c === ' ' ? 'pre' : 'normal' }}>
            {c}
          </motion.span>
        );
      })}
    </p>
  );
}

// -------- FadeUp --------
function FadeUp({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  );
}

// -------- Helpful hooks: hover cursor binders --------
function useCursorHover() {
  return {
    onMouseEnter: () => document.body.classList.add('cursor-hover'),
    onMouseLeave: () => document.body.classList.remove('cursor-hover'),
  };
}

Object.assign(window, {
  LangContext, LangProvider, useLang,
  WordsPullUp, WordsPullUpMultiStyle, ScrollLetters, FadeUp, useCursorHover,
});

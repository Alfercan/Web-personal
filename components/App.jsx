// App root + custom cursor + easter eggs
const { useEffect: uE2, useState: uS2, useRef: uR2 } = React;

function CustomCursor() {
  const dotRef = uR2(null);
  const ringRef = uR2(null);
  uE2(() => {
    let x = 0, y = 0, rx = 0, ry = 0;
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = x + 'px';
        dotRef.current.style.top = y + 'px';
      }
    };
    window.addEventListener('mousemove', onMove);
    let raf;
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    // Cursor variants on interactive elements
    const onOver = (e) => {
      const tgt = e.target;
      if (tgt.closest && tgt.closest('a, button')) document.body.classList.add('cursor-hover');
      else document.body.classList.remove('cursor-hover');
    };
    window.addEventListener('mouseover', onOver);

    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseover', onOver); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

function KonamiEgg() {
  const [show, setShow] = uS2(false);
  uE2(() => {
    const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let buf = [];
    const handler = (e) => {
      buf.push(e.key);
      if (buf.length > seq.length) buf.shift();
      if (buf.length === seq.length && buf.every((k, i) => k.toLowerCase() === seq[i].toLowerCase())) {
        setShow(true);
        setTimeout(() => setShow(false), 4500);
        document.documentElement.style.setProperty('--accent', '#7BA68D');
        setTimeout(() => document.documentElement.style.setProperty('--accent', '#D97757'), 4500);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);
  if (!show) return null;
  return <div className="konami">⚽ Modo Real Madrid activado · Gracias por jugar</div>;
}

function App() {
  return (
    <LangProvider dict={window.ALFERCAN_DICT}>
      <CustomCursor />
      <div className="grain" />
      <KonamiEgg />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <Contact />
    </LangProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

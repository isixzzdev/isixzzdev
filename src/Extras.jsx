import { useEffect, useRef, useState } from 'react';
import { me, projects } from './data';
const wa = (t) => `https://wa.me/${me.whatsapp}?text=${encodeURIComponent(t)}`;

export function Loader({ done }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1200), k = (e) => e.key === 'Escape' && done(false);
    addEventListener('keydown', k);
    return () => { clearTimeout(t); removeEventListener('keydown', k); };
  }, []);
  return (<div className="loader" role="dialog" aria-label="Welcome">
    <h2>isixzz</h2><p>{ready ? 'Hi! Want some music?' : 'Writing your welcome'}</p>
    <div className="cta">{ready && <button className="btn red" autoFocus onClick={() => done(true)}>Play music</button>}
      <button className="btn" onClick={() => done(false)}>{ready ? 'Enter quietly' : 'Skip'}</button></div>
  </div>);
}

const tints = { Mono: '#e32b1e', Ocean: '#2f7bff', Violet: '#8b5cf6', Mint: '#10c98f', Rose: '#ff4d8d' };
export function Tint() {
  const [t, setT] = useState(() => { try { return localStorage.getItem('tint') || 'Mono'; } catch { return 'Mono'; } });
  useEffect(() => { document.documentElement.style.setProperty('--red', tints[t] || tints.Mono); try { localStorage.setItem('tint', t); } catch {} }, [t]);
  return <select className="tint" aria-label="Colour tint" value={t} onChange={(e) => setT(e.target.value)}>{Object.keys(tints).map((k) => <option key={k}>{k}</option>)}</select>;
}

// Original mascot drawn for this site
export function Mascot() {
  const tips = ['Hi, I’m Kiri.', `${projects.length} projects to explore.`, 'Type .ping and I say Pong.'];
  const [n, setN] = useState(0);
  return (<button className="mascot" onClick={() => setN((n + 1) % tips.length)} aria-label="Mascot, press for another tip">
    <span aria-live="polite">{tips[n]}</span>
    <svg viewBox="0 0 100 100" width="84" aria-hidden="true"><path d="M15 45L20 8l22 20h16L80 8l5 37c8 30-10 48-35 48S7 75 15 45z" fill="#f4f4f2" stroke="#000" strokeWidth="4" />
      <ellipse cx="35" cy="54" rx="7" ry="11" /><ellipse cx="65" cy="54" rx="7" ry="11" /><circle cx="37" cy="50" r="3" fill="#3ddc84" /><circle cx="67" cy="50" r="3" fill="#3ddc84" /><path d="M43 73q7 7 14 0" fill="none" stroke="#000" strokeWidth="3" /></svg>
  </button>);
}

export function Widgets() {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const p = projects[0];
  return (<div className="widgets">
    <div><b>{now.toLocaleTimeString([], { timeZone: 'Asia/Colombo', hour: '2-digit', minute: '2-digit' })}</b>in Sri Lanka</div>
    <div><b>{projects.length}</b>projects listed</div>
    <a href={p.url} target="_blank" rel="noreferrer"><b>{p.name}</b>{p.text}</a>
    <div><b>Now</b>Working on WhatsApp bots and web projects</div>
  </div>);
}

export function Detail({ p, close }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (<dialog ref={ref} onClose={close} onClick={(e) => e.target === ref.current && ref.current.close()}>
    <div>{p.image && <img src={p.image} alt="" />}<h3>{p.name}</h3><p>{p.text}</p><p>{p.tags.join(', ')}</p>
      <div className="cta">{p.url && <a className="btn red" href={p.url} target="_blank" rel="noreferrer">Live site</a>}{p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
        <button className="btn" onClick={() => ref.current.close()}>Close</button></div></div>
  </dialog>);
}

const demos = {
  'WhatsApp bot': ['if (text === ".ping") {\n  await sock.sendMessage(from, { text: "Pong" });\n}', '.ping → Pong'],
  API: ['export default (req, res) => {\n  const { name = "dev" } = req.query;\n  res.status(200).json({ hello: name });\n};', 'GET /api/hello → { "hello": "dev" }'],
  Website: ['<h1>isixzz</h1>\n<p>Built for phones first.</p>', 'isixzz. Built for phones first.'],
};
const defaults = { Blur: 14, Tint: 20, Roundness: 24, Shine: 40 };
export function Lab() {
  const [k, setK] = useState('WhatsApp bot'), [mix, setMix] = useState(50), [g, setG] = useState(defaults), [move, setMove] = useState(true), [msg, setMsg] = useState('Copy CSS');
  const style = { backdropFilter: `blur(${g.Blur}px)`, background: `rgba(255,255,255,${g.Tint / 100})`, borderRadius: g.Roundness, boxShadow: `inset 0 1px 12px rgba(255,255,255,${g.Shine / 100})` };
  const css = `backdrop-filter: blur(${g.Blur}px);\nbackground: ${style.background};\nborder-radius: ${g.Roundness}px;\nbox-shadow: ${style.boxShadow};`;
  return (<section id="lab"><h2>Lab</h2>
    <div className="cta">{Object.keys(demos).map((d) => <button key={d} aria-pressed={d === k} onClick={() => setK(d)}>{d}</button>)}</div>
    <div className="compare"><pre>{demos[k][0]}</pre><div style={{ clipPath: `inset(0 0 0 ${mix}%)` }}>{demos[k][1]}</div></div>
    <input type="range" value={mix} onChange={(e) => setMix(+e.target.value)} aria-label="Show more code or more result" />
    <div className={'liquid' + (move ? ' move' : '')}><div style={style}>Glass</div></div>
    <div className="sliders">{Object.keys(g).map((n) => <label key={n}>{n}<input type="range" max={n === 'Blur' ? 40 : 60} value={g[n]} onChange={(e) => setG({ ...g, [n]: +e.target.value })} /></label>)}</div>
    <div className="cta"><button onClick={() => setG(Object.fromEntries(Object.keys(g).map((n) => [n, Math.floor(Math.random() * 40)])))}>Surprise me</button>
      <button onClick={() => setMove(!move)}>{move ? 'Stop the liquid' : 'Move the liquid'}</button>
      <button onClick={() => navigator.clipboard.writeText(css).then(() => setMsg('Copied'), () => setMsg('Couldn’t copy'))}>{msg}</button></div>
  </section>);
}

export function Brief() {
  const [type, setType] = useState(me.services[0][0]), [extra, setExtra] = useState([]), [note, setNote] = useState('');
  const text = `Hi isixzz, I need: ${type}.${extra.length ? ' Extras: ' + extra.join(', ') + '.' : ''} ${note}`;
  const faq = [['What can you build?', me.services.map((s) => s[1]).join(' ')], ['Which tools do you use?', Object.values(me.skills).flat().join(', ') + '.'], ['How do I start?', 'Pick what you need in this brief and send it to me on WhatsApp.']];
  return (<>
    <label>Project type <select value={type} onChange={(e) => setType(e.target.value)}>{me.services.map(([n]) => <option key={n}>{n}</option>)}</select></label>
    <fieldset><legend>Extras</legend>{['Admin commands', 'Login', 'Payments', 'Dashboard', 'Music or media', 'Hosting setup'].map((x) => <button key={x} aria-pressed={extra.includes(x)} onClick={() => setExtra(extra.includes(x) ? extra.filter((y) => y !== x) : [...extra, x])}>{x}</button>)}</fieldset>
    <textarea aria-label="Anything else" placeholder="Anything else?" value={note} onChange={(e) => setNote(e.target.value)} />
    <p className="preview">{text}</p>
    <a className="btn red" href={wa(text)} target="_blank" rel="noreferrer">Send on WhatsApp</a>
    <div className="faq">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </>);
}

export function tilt(e) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.transform = e.type === 'pointerleave' ? '' : `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 8}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 8}deg)`;
}

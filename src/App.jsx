import { useEffect, useState } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight, Copy, Check } from 'lucide-react';
import { me, projects } from './data';
import { Loader, Tint, Mascot, Widgets, Detail, Lab, Brief, tilt } from './Extras.jsx';
import Player from './Player.jsx';
const nav = ['about', 'work', 'lab', 'services', 'contact'];
const wa = (text) => `https://wa.me/${me.whatsapp}?text=${encodeURIComponent(text)}`;
const load = () => { try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; } };
export default function App() {
  const [theme, setTheme] = useState(load), [open, setOpen] = useState(false), [active, setActive] = useState('');
  const [intro, setIntro] = useState(true), [music, setMusic] = useState(false), [pick, setPick] = useState(null);
  const [q, setQ] = useState(''), [tag, setTag] = useState('All'), [copied, setCopied] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme); } catch {} }, [theme]);
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55%' });
    document.querySelectorAll('section[id]').forEach((s) => o.observe(s));
    return () => o.disconnect();
  }, []);
  const tags = ['All', 'WhatsApp', 'Web', 'Node.js', 'Baileys'];
  const shown = projects.filter((p) => (tag === 'All' || p.tags.includes(tag)) && [p.name, p.text, ...p.tags].join(' ').toLowerCase().includes(q.toLowerCase()));
  const copy = () => navigator.clipboard.writeText('+' + me.whatsapp).then(() => setCopied(true), () => {});
  return (<>
    {intro && <Loader done={(m) => { setMusic(m); setIntro(false); }} />}
    {pick && <Detail p={pick} close={() => setPick(null)} />}
    <div className="progress" />
    <header>
      <a href="#top" className="logo"><img src="/favicon.svg" alt="" />ISIXZZ</a>
      <nav className={open ? 'open' : ''}>{nav.map((n) => <a key={n} href={'#' + n} aria-current={active === n || undefined} onClick={() => setOpen(false)}>{n}</a>)}</nav>
      <Tint />
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Switch theme">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
    <main id="top">
      <section className="hero">
        <h1 aria-label="isixzz">ISIX<br />ZZ</h1>
        <div className="art"><i /><img src="/portrait.webp" alt="Portrait of isixzz" /></div>
        <p>I'm {me.aka}. I build WhatsApp bots, APIs and websites from {me.location}.</p>
        <div className="cta"><a className="btn red" href="#contact">Start a project</a><a className="btn" href="#work">See my work</a></div>
        <span className="status">Open to new work</span>
        <Mascot />
      </section>
      <Widgets />
      <section id="about"><h2>About</h2>
        <div className="cols"><div>{me.about.map((a) => <p key={a}>{a}</p>)}</div>
          <dl>{Object.entries(me.skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}</dl></div>
      </section>
      <section id="work"><h2>Work</h2>
        <div className="filters">{tags.map((t) => <button key={t} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>)}
          <input type="search" placeholder="Search projects" aria-label="Search projects" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="grid">{shown.map((p) => (<article key={p.name} onPointerMove={tilt} onPointerLeave={tilt}>
          <div className="shot" data-name={p.name}>{p.image && <img src={p.image} alt={p.name + ' preview'} loading="lazy" onError={(e) => e.target.remove()} />}</div>
          <h3><button className="link" onClick={() => setPick(p)}>{p.name}</button></h3><p>{p.text}</p><small>{p.tags.join(', ')}</small>
          <div>{p.url && <a href={p.url} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={14} /></a>}{p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>}</div>
        </article>))}</div>
        {!shown.length && <p>No projects match. Clear the search or choose All.</p>}
      </section>
      <Lab />
      <section id="services"><h2>Services</h2>
        <div className="cards">{me.services.map(([n, t]) => <div key={n}><h3>{n}</h3><p>{t}</p></div>)}</div>
        <ol>{me.steps.map(([n, t]) => <li key={n}><b>{n}</b> {t}</li>)}</ol>
      </section>
      <section id="contact"><h2>Say hi</h2>
        <Brief />
        <div className="cta"><button className="btn" onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Number copied' : 'Copy number'}</button></div>
      </section>
    </main>
    <footer>© {new Date().getFullYear()} isixzz <a href="#top">Back to top</a></footer>
    <Player start={music} />
  </>);
}

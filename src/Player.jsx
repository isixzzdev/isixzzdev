import { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, ListMusic } from 'lucide-react';
import { tracks } from './data';
export default function Player({ start }) {
  const [i, setI] = useState(0), [on, setOn] = useState(false), [list, setList] = useState(false), [pos, setPos] = useState(0), [len, setLen] = useState(0), audio = useRef(null);
  const t = tracks[i], go = (d) => { setI((i + d + tracks.length) % tracks.length); setPos(0); };
  useEffect(() => { if (start) setOn(true); }, [start]);
  useEffect(() => { if (on) audio.current.play().catch(() => setOn(false)); else audio.current.pause(); }, [on, i]);
  return (<aside className="player" aria-label="Music player">
    <audio ref={audio} src={t.src} preload="none" onEnded={() => go(1)} onTimeUpdate={(e) => setPos(e.target.currentTime)} onDurationChange={(e) => setLen(e.target.duration)} />
    {list && <div className="list">{tracks.map((x, n) => <button key={x.src} aria-pressed={n === i} onClick={() => { setI(n); setOn(true); }}>{x.title} {x.artist && `by ${x.artist}`}</button>)}
      <label>Volume<input type="range" max="1" step=".05" defaultValue="1" onChange={(e) => { audio.current.volume = +e.target.value; }} /></label></div>}
    <img src={t.cover} alt="" className={on ? 'spin' : ''} />
    <span>{t.title}<small>{t.version}</small><input type="range" max={len || 0} value={pos} aria-label="Song position" onChange={(e) => { audio.current.currentTime = +e.target.value; }} /></span>
    <button onClick={() => go(-1)} aria-label="Previous track"><SkipBack size={16} /></button>
    <button onClick={() => setOn(!on)} aria-label={on ? 'Pause' : 'Play'}>{on ? <Pause size={18} /> : <Play size={18} />}</button>
    <button onClick={() => go(1)} aria-label="Next track"><SkipForward size={16} /></button>
    <button onClick={() => setList(!list)} aria-label="Playlist" aria-expanded={list}><ListMusic size={16} /></button>
  </aside>);
}

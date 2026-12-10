import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { Dict } from '../i18n';
import type { IconName } from '../lib/icons';
import Confetti from './Confetti';
import Icon from './Icon';

const WATER_GOAL = 8;
const START = { water: 6, done: ['meditate', 'run'] as string[] };
const TASKS = [
  { id: 'meditate', icon: 'meditate', color: '#9B5DE5' },
  { id: 'run', icon: 'run', color: '#FF6B4A' },
  { id: 'vitamin', icon: 'vitamin', color: '#FFB020' },
  { id: 'read', icon: 'book', color: '#17A589' },
] as const satisfies { id: string; icon: IconName; color: string }[];
const TOTAL = TASKS.length + 1;
const RING = 2 * Math.PI * 30;

export default function HeroPhone({ t, hint }: { t: Dict['phone']; hint: string }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [water, setWater] = useState(START.water);
  const [done, setDone] = useState(START.done);
  const [touched, setTouched] = useState(false);

  const count = done.length + (water >= WATER_GOAL ? 1 : 0);
  const all = count === TOTAL;
  const percent = Math.round((count / TOTAL) * 100);

  // Pointer position over the hero, −1…1, drives the tilt and the floating tiles.
  const px = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const rotateY = useTransform(px, [-1, 1], [-11, 11]);
  const rotateX = useTransform(py, [-1, 1], [8, -8]);
  const near = { x: useTransform(px, (v) => v * 26), y: useTransform(py, (v) => v * 26) };
  const far = { x: useTransform(px, (v) => v * -18), y: useTransform(py, (v) => v * -18) };

  useEffect(() => {
    const hero = root.current?.closest('.hero') as HTMLElement | null;
    if (!hero || reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width) * 2 - 1);
      py.set(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const leave = () => { px.set(0); py.set(0); };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    return () => { hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); };
  }, [reduced, px, py]);

  const toggle = (id: string) => {
    setTouched(true);
    setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  };
  const reset = () => { setWater(START.water); setDone(START.done); };
  const [waterName, waterSub, unit] = t.list.water;

  return (
    <MotionConfig reducedMotion="user">
      <div className="phone-col" ref={root}>
        <motion.span className="deco d1" style={near} aria-hidden="true" />
        <motion.span className="deco d2" style={far} aria-hidden="true" />
        <motion.span className="deco d3" style={near} aria-hidden="true"><Icon name="check" size={30} color="#18181B" width={3.6} /></motion.span>
        <motion.div className="phone" style={{ rotateX, rotateY }} role="group" aria-label={t.label}>
          <div className="ph-date">{t.date}</div>
          <div className="ph-title">{t.greeting}</div>
          <div className="prog">
            <svg width="66" height="66" viewBox="0 0 72 72" aria-hidden="true">
              <circle cx="36" cy="36" r="30" fill="none" stroke="#2E2E33" strokeWidth="9" />
              <motion.circle cx="36" cy="36" r="30" fill="none" stroke="#C6F24E" strokeWidth="9" strokeLinecap="round" strokeDasharray={RING} transform="rotate(-90 36 36)" initial={false} animate={{ strokeDashoffset: RING * (1 - count / TOTAL) }} transition={{ type: 'spring', stiffness: 70, damping: 15 }} />
              <text x="36" y="41" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">{percent}%</text>
            </svg>
            <div aria-live="polite">
              <b>{all ? t.allDone : t.progress}</b>
              <small>{count}/{TOTAL} {t.habits}</small>
              <motion.span className="streak" key={String(all)} initial={touched ? { scale: 0.7 } : false} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }}>{t.streak.replace('{n}', all ? '13' : '12')}</motion.span>
            </div>
          </div>
          <ul className="hlist">
            <li className={`hcard${water >= WATER_GOAL ? ' done' : ''}`}>
              <span className="hicon" style={{ background: '#3BA7F5' }}><Icon name="water" color="#fff" /></span>
              <span className="hbody">
                <span className="hn">{waterName} <em>{water}/{WATER_GOAL} {unit}</em></span>
                <span className="hs">{waterSub}</span>
                <span className="seg" aria-hidden="true">{Array.from({ length: WATER_GOAL }, (_, i) => <i key={i} className={i < water ? 'on' : ''} />)}</span>
              </span>
              <motion.button type="button" className="plus" whileTap={{ scale: 0.85 }} disabled={water >= WATER_GOAL} aria-label={`${t.addOne}: ${waterName}`} onClick={() => { setTouched(true); setWater((w) => Math.min(WATER_GOAL, w + 1)); }}>{water >= WATER_GOAL ? <Icon name="check" size={14} width={3.2} /> : '+1'}</motion.button>
            </li>
            {TASKS.map(({ id, icon, color }) => {
              const on = done.includes(id);
              const [name, sub] = t.list[id];
              return (
                <li key={id}>
                  <motion.button type="button" className={`hcard${on ? ' done' : ''}`} aria-pressed={on} aria-label={`${t.mark}: ${name}`} onClick={() => toggle(id)} whileTap={{ scale: 0.97 }}>
                    <span className="hicon" style={{ background: color }}><Icon name={icon} color="#fff" /></span>
                    <span className="hbody">
                      <span className="hn">{name}</span>
                      <span className="hs">{sub}</span>
                      {id === 'vitamin' && !on && <span className="missed">{t.missed}</span>}
                    </span>
                    <span className="hcheck" style={on ? { borderColor: color, background: color } : undefined}>
                      <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}><Icon name="check" size={14} color="#fff" width={3.2} /></motion.span>
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
          {all && <Confetti />}
        </motion.div>
        <AnimatePresence mode="wait" initial={false}>
          {all ? (
            <motion.button key="reset" type="button" className="hint btn-mini" onClick={reset} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{t.reset}</motion.button>
          ) : !touched ? (
            <motion.span key="hint" className="hint" exit={{ opacity: 0 }}>{hint}</motion.span>
          ) : <span key="none" className="hint" />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

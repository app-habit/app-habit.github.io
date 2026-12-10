import { AnimatePresence, MotionConfig, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import type { Dict } from '../i18n';
import Confetti from './Confetti';
import Icon from './Icon';

const COLORS = ['#6A3FC7', '#B8401F', '#0E6E5C', '#3F43C4'];
const KNOB = 56;
const PAD = 3;

// The control that was pressed is gone by now: keep keyboard focus inside the demo.
const focusOnMount = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

export default function AlarmDemo({ t }: { t: Dict['alarm']['demo'] }) {
  const [color, setColor] = useState(0);
  const [state, setState] = useState<'ringing' | 'done' | 'snoozed' | 'dismissed'>('ringing');
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const textOpacity = useTransform(x, [0, 110], [1, 0]);

  const finish = (next: typeof state) => {
    setState(next);
  };
  const travel = () => (track.current?.clientWidth ?? 0) - KNOB - PAD * 2;
  const release = () => {
    const max = travel();
    if (x.get() > max * 0.75) animate(x, max, { duration: 0.15 }).then(() => finish('done'));
    else animate(x, 0, { type: 'spring', stiffness: 400, damping: 28 });
  };
  const again = () => { x.set(0); setState('ringing'); };

  return (
    <MotionConfig reducedMotion="user">
      <div className="alarm-art">
        <motion.div className="alarm-card" role="group" aria-label={t.label} initial={false} animate={{ backgroundColor: COLORS[color] }} transition={{ duration: 0.4 }}>
          <AnimatePresence mode="wait" initial={false}>
            {state === 'ringing' ? (
              <motion.div key="ring" className="ac-view" exit={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.2 }}>
                <div className="ac-date">{t.date}</div><div className="ac-time">06:30</div>
                <div className="ac-ring" aria-hidden="true"><i /><i /><i /><span style={{ color: COLORS[color] }}><Icon name="meditate" size={38} /></span></div>
                <div className="ac-name">{t.name}</div><div className="ac-quote">{t.quote}</div><div className="ac-chip">{t.chip}</div>
                <button type="button" className="ac-key" onClick={() => finish('done')}>{t.complete}</button>
                <div className="ac-slide" ref={track} aria-hidden="true">
                  <motion.div className="ac-knob" drag="x" dragConstraints={track} dragElastic={0} dragMomentum={false} style={{ x }} onDragEnd={release} whileTap={{ scale: 0.96 }}><Icon name="check" size={24} color="#18181B" width={3} /></motion.div>
                  <motion.span style={{ opacity: textOpacity }}>{t.slide} <b>›››</b></motion.span>
                </div>
                <div className="ac-btns">
                  <button type="button" onClick={() => finish('snoozed')}>{t.snooze}</button>
                  <button type="button" onClick={() => finish('dismissed')}>{t.dismiss}</button>
                </div>
              </motion.div>
            ) : (
              <motion.div key={state} className="ac-view ac-end" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} role="status">
                {state === 'done' ? (
                  <>
                    <div className="ac-badge"><Icon name="check" size={56} color="#18181B" width={3.4} /><Confetti /></div>
                    <div className="ac-big">{t.doneTitle}</div><div className="ac-quote">{t.doneBody}</div><div className="ac-chip">{t.doneChip}</div>
                  </>
                ) : (
                  <>
                    <div className="ac-badge dim"><Icon name={state === 'snoozed' ? 'alarm' : 'bellOff'} size={52} color="#fff" /></div>
                    <div className="ac-name">{state === 'snoozed' ? t.snoozed : t.dismissed}</div>
                  </>
                )}
                <button type="button" ref={focusOnMount} className="ac-again" onClick={again}>{t.again}</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        <div className="swatches" role="group" aria-label={t.color}>
          {COLORS.map((c, i) => <button key={c} type="button" aria-pressed={i === color} aria-label={t.colors[i]} onClick={() => setColor(i)}><i style={{ background: c }} /></button>)}
        </div>
      </div>
    </MotionConfig>
  );
}

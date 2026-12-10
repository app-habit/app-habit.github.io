import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import type { Dict } from '../i18n';
import Icon from './Icon';

const KINDS = ['alarm', 'silent'] as const;

export default function RemindDemo({ t }: { t: Dict['remindDemo'] }) {
  const [kind, setKind] = useState<(typeof KINDS)[number]>('alarm');
  const view = {
    alarm: { icon: 'alarm', color: '#FF6B4A', name: t.alarmName, note: t.alarmNote },
    silent: { icon: 'bellOff', color: '#5B5FEF', name: t.silentName, note: t.silentNote },
  } as const;
  const v = view[kind];
  return (
    <MotionConfig reducedMotion="user">
      <div className="seg-tabs" role="group" aria-label={t.group}>
        {KINDS.map((k) => (
          <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>
            {k === kind && <motion.i layoutId="remind-pill" className="seg-pill" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
            <span>{t[k]}</span>
          </button>
        ))}
      </div>
      <div className={`remind-stage is-${kind}`} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={kind} className="remind-view" initial={{ opacity: 0, y: 24, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ type: 'spring', stiffness: 320, damping: 26 }}>
            {kind === 'alarm' && <div className="rv-time" aria-hidden="true">06:30</div>}
            <div className="rv-card">
              <span className={`hicon ${kind === 'alarm' ? 'ringing' : ''}`} style={{ background: v.color }}><Icon name={v.icon} color="#fff" size={22} /></span>
              <span className="hbody"><b>{v.name}</b><small>{v.note}</small></span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

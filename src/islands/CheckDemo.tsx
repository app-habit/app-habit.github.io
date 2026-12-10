import { MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import type { Dict } from '../i18n';
import Icon from './Icon';

/** One habit on three surfaces: checking it on any of them checks it everywhere. */
export default function CheckDemo({ t }: { t: Dict['checkDemo'] }) {
  const [done, setDone] = useState(false);
  const toggle = () => setDone((d) => !d);
  const props = (where: string) => ({ type: 'button' as const, onClick: toggle, 'aria-pressed': done, 'aria-label': `${done ? t.unmark : t.mark}: ${t.name} (${where})`, whileTap: { scale: 0.95 } });
  const tick = (
    <span className={`hcheck${done ? ' on' : ''}`}>
      <motion.span initial={false} animate={{ scale: done ? 1 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 16 }}><Icon name="check" size={14} color="#fff" width={3.2} /></motion.span>
    </span>
  );
  return (
    <MotionConfig reducedMotion="user">
      <div className="surfaces">
        <div><small>{t.app}</small>
          <motion.button {...props(t.app)} className="sf-row"><span className="hicon"><Icon name="run" color="#fff" /></span><b>{t.name}</b>{tick}</motion.button>
        </div>
        <div className="sf-pair">
          <div><small>{t.widget}</small>
            <motion.button {...props(t.widget)} className="sf-widget"><strong><motion.span key={String(done)} initial={{ y: 10 }} animate={{ y: 0 }}>{done ? 13 : 12}</motion.span> <small>{t.days}</small></strong>{tick}</motion.button>
          </div>
          <div><small>{t.notif}</small>
            <motion.button {...props(t.notif)} className="sf-notif"><b>{t.name}</b><span className={done ? 'on' : ''}>{done && <Icon name="check" size={13} width={3.4} />}{t.done}</span></motion.button>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

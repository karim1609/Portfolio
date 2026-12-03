import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Sunrise, Sunset, Star, CloudSun } from 'lucide-react';
import { useClock } from './useClock';
import { Reveal } from '@/components/ui/Reveal';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type Lang = 'EN' | 'FR' | 'AR';

const LANG_DATA: Record<
  Lang,
  {
    nextLabel: string;
    countdownLabel: string;
    prayers: { name: string; adhan: string; iqama: string; icon: typeof Sunrise }[];
  }
> = {
  EN: {
    nextLabel: 'Next prayer (sample)',
    countdownLabel: 'Adhan / Iqama',
    prayers: [
      { name: 'Fajr', adhan: '05:12', iqama: '+20m', icon: Sunrise },
      { name: 'Dhuhr', adhan: '13:05', iqama: '+15m', icon: Sun },
      { name: 'Asr', adhan: '16:38', iqama: '+15m', icon: CloudSun },
      { name: 'Maghrib', adhan: '19:21', iqama: '+05m', icon: Sunset },
      { name: 'Isha', adhan: '20:47', iqama: '+15m', icon: Moon },
    ],
  },
  FR: {
    nextLabel: 'Prochaine prière (exemple)',
    countdownLabel: 'Adhan / Iqama',
    prayers: [
      { name: 'Fajr', adhan: '05:12', iqama: '+20m', icon: Sunrise },
      { name: 'Dhouhr', adhan: '13:05', iqama: '+15m', icon: Sun },
      { name: 'Asr', adhan: '16:38', iqama: '+15m', icon: CloudSun },
      { name: 'Maghreb', adhan: '19:21', iqama: '+05m', icon: Sunset },
      { name: 'Icha', adhan: '20:47', iqama: '+15m', icon: Moon },
    ],
  },
  AR: {
    nextLabel: 'الصلاة القادمة (نموذج)',
    countdownLabel: 'الأذان / الإقامة',
    prayers: [
      { name: 'الفجر', adhan: '05:12', iqama: '+20m', icon: Sunrise },
      { name: 'الظهر', adhan: '13:05', iqama: '+15m', icon: Sun },
      { name: 'العصر', adhan: '16:38', iqama: '+15m', icon: CloudSun },
      { name: 'المغرب', adhan: '19:21', iqama: '+05m', icon: Sunset },
      { name: 'العشاء', adhan: '20:47', iqama: '+15m', icon: Moon },
    ],
  },
};

/**
 * Interactive Java 21 / Swing kiosk preview.
 * Switch between EN / FR / AR and select prayers to preview scheduling.
 * Illustrative sample times; Tawkit computes real times offline.
 */
export function TawkitKiosk() {
  const { time, date } = useClock();
  const reduced = usePrefersReducedMotion();
  const [lang, setLang] = useState<Lang>('EN');
  const [selectedIdx, setSelectedIdx] = useState(1);

  const current = LANG_DATA[lang];
  const highlighted = current.prayers[selectedIdx] ?? current.prayers[1];

  return (
    <Reveal className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      {/* kiosk chrome */}
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md border border-accent/40 bg-surface text-accent">
            <Star size={12} />
          </span>
          <span className="font-display text-xs font-semibold tracking-wide text-fg">Tawkit</span>
          <span className="rounded-full border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-wider text-faint">
            Java 21 · Swing
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {(['EN', 'FR', 'AR'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={[
                'rounded px-1.5 py-0.5 font-mono text-[0.6rem] transition-all',
                lang === code
                  ? 'bg-accent font-semibold text-white'
                  : 'border border-line bg-surface text-faint hover:text-fg',
              ].join(' ')}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* clock */}
      <div className="bg-gradient-to-b from-surface-2/50 to-surface px-5 pt-6 text-center">
        <div className="font-display text-5xl font-semibold tabular-nums tracking-tight text-fg sm:text-6xl" aria-live="off">
          {time}
        </div>
        <div className="mt-2 font-mono text-xs text-muted">{date}</div>
        <div className="mt-2 inline-flex items-center gap-3 font-mono text-[0.62rem] text-faint">
          <span className="inline-flex items-center gap-1">
            <CloudSun size={11} className="text-accent" /> optional weather/geo
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" /> offline ready
          </span>
        </div>
      </div>

      {/* next prayer highlight */}
      <div className="mx-5 mt-5 flex items-center justify-between rounded-xl border border-accent/30 bg-accent/8 px-4 py-3">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">{current.nextLabel}</p>
          <p className="font-display text-base font-semibold text-fg">
            {highlighted.name} · {highlighted.adhan}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-faint">{current.countdownLabel}</p>
          <p className="font-mono text-sm font-medium tabular-nums text-accent">Iqama {highlighted.iqama}</p>
        </div>
      </div>

      {/* prayer table */}
      <div className="p-5">
        <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-ink/40">
          {current.prayers.map((p, idx) => {
            const Icon = p.icon;
            const isSelected = idx === selectedIdx;
            return (
              <motion.li
                key={p.name}
                whileHover={reduced ? undefined : { x: 2 }}
                onClick={() => setSelectedIdx(idx)}
                className={[
                  'flex cursor-pointer items-center justify-between px-4 py-2.5 transition-colors',
                  isSelected ? 'bg-accent/10' : 'hover:bg-surface-2',
                ].join(' ')}
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-fg">
                  <Icon size={15} className={isSelected ? 'text-accent' : 'text-muted'} />
                  {p.name}
                </span>
                <span className="flex items-center gap-3 font-mono text-xs tabular-nums">
                  <span className="text-muted">{p.adhan}</span>
                  <span className="rounded border border-line bg-surface px-1.5 py-0.5 text-[0.62rem] text-accent">
                    {p.iqama}
                  </span>
                </span>
              </motion.li>
            );
          })}
        </ul>
        <p className="mt-3 text-[0.64rem] leading-relaxed text-faint">
          Illustrative kiosk preview · sample times. Tawkit computes real prayer times offline with astronomical calculations.
        </p>
      </div>
    </Reveal>
  );
}

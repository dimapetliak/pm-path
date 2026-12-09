import { useEffect, useState } from 'react';
import { UiIcon } from './UiIcon';
import { ICONS } from '../../shared/schema.js';
import { UI_ICONS } from '../uiIcons';
import { LANGS, lang, setLang, t } from '../i18n';

export function ProgressRing({ ratio, done, size = 18 }: { ratio: number; done?: boolean; size?: number }) {
  const r = size / 2 - 2;
  const c = 2 * Math.PI * r;
  if (done) {
    return (
      <span className="ring done" style={{ width: size, height: size }} aria-label={t('ring.done')}>
        <UiIcon name="check" size={size - 6} />
      </span>
    );
  }
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={t(ratio > 0 ? 'ring.started' : 'ring.new')}>
      <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} />
      {ratio > 0 && (
        <circle
          className="ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeDasharray={`${c * ratio} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      )}
    </svg>
  );
}

export function useReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const on = () => setReduced(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  useEffect(() => {
    const on = () => setTheme(document.documentElement.dataset.theme ?? 'light');
    window.addEventListener('pmpath:theme', on);
    return () => window.removeEventListener('pmpath:theme', on);
  }, []);
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('pmpath:theme', next);
    } catch {
      /* ignore */
    }
    setTheme(next);
    window.dispatchEvent(new Event('pmpath:theme'));
  };
  return (
    <button type="button" className="icon-btn" onClick={flip} aria-label={t(theme === 'dark' ? 'theme.toLight' : 'theme.toDark')} title={t('theme.title')}>
      <UiIcon name={theme === 'dark' ? 'sun' : 'moon'} />
    </button>
  );
}

/** EN / RU switch. Switching saves the choice and reloads, so lessons and interface change together. */
export function LangSwitch() {
  return (
    <div className="lang-switch" role="group" aria-label={t('lang.label')}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className={`lang-opt${l === lang ? ' on' : ''}`}
          aria-pressed={l === lang}
          lang={l}
          title={l === 'en' ? 'English' : 'Русский'}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export const CHAPTER_LABEL: Record<string, string> = {
  setup: t('ch.setup'),
  problem: t('ch.problem'),
  idea: t('ch.idea'),
  how: t('ch.how'),
  example: t('ch.example'),
  'watch-out': t('ch.watch-out'),
  recap: t('ch.recap'),
};

export const LEVEL_LABEL: Record<string, string> = {
  beginner: t('lvl.beginner'),
  intermediate: t('lvl.intermediate'),
  advanced: t('lvl.advanced'),
};

/**
 * A tiny isometric block in the module colour with the module icon painted on
 * top: the course's identity mark (sidebar, home cards, lesson header).
 */
export function IsoBadge({ icon, size = 32, className }: { icon?: string; size?: number; className?: string }) {
  // drawn in a 48 x 48 box: top diamond + two side faces
  const markup = icon ? (UI_ICONS[icon] ?? ICONS[icon] ?? '') : '';
  const k = 0.62; // icon scale on the top face
  const m = `matrix(${k},${k / 2},${-k},${k / 2},${24 - 12 * k + 12 * k},${15 - 12 * (k / 2) - 12 * (k / 2)})`;
  return (
    <svg className={`iso-badge${className ? ` ${className}` : ''}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <polygon className="ib-left" points="5,15 24,25 24,44 5,34" />
      <polygon className="ib-right" points="24,25 43,15 43,34 24,44" />
      <polygon className="ib-top" points="24,5 43,15 24,25 5,15" />
      {markup && <g className="ib-icon" transform={m} dangerouslySetInnerHTML={{ __html: markup }} />}
    </svg>
  );
}

/** Short name for a step, for the timeline ("Sessions: the server keeps the list" -> "Sessions"). */
export function shortTitle(title: string) {
  const plain = title.replace(/<[^>]+>/g, '');
  const parts = plain.split(/:|,|\s[—–-]\s|\?|\(/);
  let t = (parts[0].trim().length >= 5 ? parts[0] : plain).trim();
  if (t.length > 22) {
    const words = t.split(/\s+/);
    let out = '';
    for (const w of words) {
      if ((out + ' ' + w).trim().length > 20) break;
      out = (out + ' ' + w).trim();
    }
    t = `${out || words[0]}…`;
  }
  return t;
}

/** PM Path logo: a foundation slab with a block set on it. */
export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <polygon className="bm-l" points="3,27 24,38 24,44 3,33" />
      <polygon className="bm-r" points="24,38 45,27 45,33 24,44" />
      <polygon className="bm-t" points="24,16 45,27 24,38 3,27" />
      <polygon className="bm-l2" points="13,16 24,22 24,33 13,27" />
      <polygon className="bm-r2" points="24,22 35,16 35,27 24,33" />
      <polygon className="bm-t2" points="24,10 35,16 24,22 13,16" />
    </svg>
  );
}

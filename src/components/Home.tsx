import { useEffect, useMemo, useState } from 'react';
import { resolveLessonScenes } from '../../shared/schema.js';
import { polyBox, sceneLayout } from '../../shared/iso.js';
import type { ResolvedScene } from '../../shared/schema.js';
import { allLessons, findModule, loadLesson, modules, moduleNumber, storyIntro } from '../content';
import { lessonRatio, useProgress } from '../progress';
import { href } from '../router';
import { IsoBadge, LEVEL_LABEL, ProgressRing, useReducedMotion } from './bits';
import { SceneView, sceneBounds } from './SceneView';
import { UiIcon } from './UiIcon';
import { count, num, plural, t } from '../i18n';

// The home page hero diagram: evidence flows to you, decisions flow to the team.
const HERO: ResolvedScene = {
  nodes: [
    { id: 'cafes', x: 0.8, y: 3.2, label: t('hero.cafes', { n: 1200 }), kind: 'person', icon: 'users', shape: 'crowd' },
    { id: 'you', x: 4.4, y: 3.2, label: t('hero.you'), icon: 'id-card', kind: 'person', status: 'active' },
    { id: 'lena', x: 8.0, y: 3.2, label: t('hero.team'), icon: 'code', kind: 'server' },
    { id: 'app', x: 11.2, y: 3.2, label: 'Shiftly', icon: 'calendar', kind: 'server' },
    { id: 'data', x: 4.4, y: 7.1, label: t('hero.data'), icon: 'chart', kind: 'data' },
  ],
  edges: [
    { id: 'cafes>you', from: 'cafes', to: 'you', packet: { kind: 'data' } },
    { id: 'data>you', from: 'data', to: 'you', packet: { kind: 'data', speed: 'slow' } },
    { id: 'you>lena', from: 'you', to: 'lena', packet: { kind: 'response', speed: 'slow' } },
    { id: 'lena>app', from: 'lena', to: 'app', packet: { kind: 'job', speed: 'slow' } },
  ],
  zones: [],
  notes: [],
};

export function Home() {
  const progress = useProgress();
  const reduced = useReducedMotion();
  const heroBounds = useMemo(() => sceneBounds([HERO]), []);
  const done = allLessons.filter((l) => progress.lessons[l.key]?.completed).length;
  const minutes = allLessons.reduce((a, l) => a + (l.minutes || 0), 0);
  const lastKey = progress.last;
  const last = lastKey ? allLessons.find((l) => l.key === lastKey) : undefined;
  const lastP = lastKey ? progress.lessons[lastKey] : undefined;
  const firstOpen = allLessons.find((l) => !progress.lessons[l.key]?.completed);
  const resume = last && !lastP?.completed ? last : firstOpen;
  const resumeModule = resume ? findModule(resume.moduleId) : undefined;
  const hours = Math.round(minutes / 6) / 10;
  const intro = storyIntro();

  return (
    <div className="page home">
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t('home.eyebrow')}
          </p>
          <h1>
            {t('home.h1a')}
            <em>{t('home.h1em')}</em>
            {t('home.h1b')}
          </h1>
          <p className="lead">{t('home.lead')}</p>
          <ul className="hero-stats" aria-label={t('home.glance')}>
            <li>
              <b>{num(modules.length)}</b> {plural(modules.length, 'module')}
            </li>
            <li>
              <b>{num(allLessons.length)}</b> {plural(allLessons.length, 'lesson')}
            </li>
            <li>
              <b>{hours >= 1 ? t('home.hours', { n: hours }) : t('home.mins', { n: minutes })}</b> {t('home.inTotal')}
            </li>
            <li>
              <b>
                {done}/{allLessons.length}
              </b>{' '}
              {t('home.done')}
            </li>
          </ul>
          {resume && resumeModule && (
            <a className="resume" href={href.lesson(resume.moduleId, resume.id)} data-color={resumeModule.color}>
              <IsoBadge icon={resumeModule.icon} size={44} className="resume-badge" />
              <span className="resume-main">
                <span className="resume-label">{t(lastP && last === resume ? 'home.continue' : done ? 'home.upNext' : 'home.startHere')}</span>
                <span className="resume-title">{resume.title}</span>
                <span className="resume-meta">
                  {resumeModule.title} · {resume.minutes} {t('min')}
                </span>
              </span>
              <span className="resume-go" aria-hidden="true">
                <UiIcon name="arrow-right" size={20} />
              </span>
            </a>
          )}
          {intro && resume?.key !== intro.key && (
            <a className="start-here" href={href.lesson(intro.moduleId, intro.id)}>
              <b>{t('home.startHereB')}</b> {t('home.startHereText', { title: intro.title, min: intro.minutes })}
              <UiIcon name="arrow-right" size={15} />
            </a>
          )}
        </div>
        {heroBounds && (
          <div className="hero-art" aria-hidden="true">
            <SceneView scene={HERO} bounds={heroBounds} reduced={reduced} stepKey={0} legend={false} frame="content" />
          </div>
        )}
      </header>

      <section aria-labelledby="modules-h">
        <div className="section-head">
          <h2 id="modules-h" className="section-title">
            {t('home.course')}
          </h2>
          <p className="muted">{t('home.courseSub')}</p>
        </div>
        <ol className="module-grid">
          {modules.map((m) => {
            const total = m.lessons.length;
            const doneHere = m.lessons.filter((l) => progress.lessons[l.key]?.completed).length;
            const mins = m.lessons.reduce((a, l) => a + (l.minutes || 0), 0);
            return (
              <li key={m.id}>
                <a className={`module-card${total ? '' : ' empty'}`} href={href.module(m.id)} data-color={m.color}>
                  <span className="module-card-top">
                    <IsoBadge icon={m.icon} size={58} className="module-badge" />
                    <span className="module-num">{moduleNumber(m)}</span>
                  </span>
                  <span className="module-title">{m.title}</span>
                  <span className="module-summary">{m.summary}</span>
                  <span className="module-foot">
                    {total ? (
                      <>
                        <span className="module-meta">
                          {count(total, 'lesson')} · {mins} {t('min')}
                        </span>
                        <span className="module-progress">
                          <span className="bar small" aria-label={t('home.ofDone', { done: doneHere, total })}>
                            <span style={{ width: `${(doneHere / total) * 100}%` }} />
                          </span>
                          <span className="num">
                            {doneHere}/{total}
                          </span>
                        </span>
                      </>
                    ) : (
                      <span className="soon">{t('home.comingSoon')}</span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

export function ModulePage({ moduleId }: { moduleId: string }) {
  const progress = useProgress();
  const m = findModule(moduleId);
  if (!m) return <NotFound what="module" />;
  const doneHere = m.lessons.filter((l) => progress.lessons[l.key]?.completed).length;
  const mins = m.lessons.reduce((a, l) => a + (l.minutes || 0), 0);
  return (
    <div className="page module-page" data-color={m.color}>
      <a className="back-link" href={href.home()}>
        <UiIcon name="arrow-left" size={16} /> {t('mod.all')}
      </a>
      <header className="module-head">
        <IsoBadge icon={m.icon} size={76} className="module-head-badge" />
        <div>
          <span className="module-kicker">{t('side.module', { n: moduleNumber(m) })}</span>
          <h1>{m.title}</h1>
          <p className="lead">{m.summary}</p>
          {m.lessons.length > 0 && (
            <ul className="chips">
              <li className="chip">
                <UiIcon name="layers" size={14} /> {count(m.lessons.length, 'lesson')}
              </li>
              <li className="chip">
                <UiIcon name="timer" size={14} /> {mins} {t('min')}
              </li>
              <li className="chip">
                <UiIcon name="circle-check" size={14} /> {t('mod.doneChip', { n: doneHere })}
              </li>
            </ul>
          )}
        </div>
      </header>
      {m.lessons.length === 0 ? (
        <div className="empty-state">
          <UiIcon name="clock" size={22} />
          <div>
            <p className="empty-title">{t('mod.emptyTitle')}</p>
            <p className="muted">{t('mod.emptyText')}</p>
          </div>
        </div>
      ) : (
        <ol className="lesson-list">
          {m.lessons.map((l) => {
            const p = progress.lessons[l.key];
            return (
              <li key={l.key}>
                <a className="lesson-row" href={href.lesson(m.id, l.id)}>
                  <span className="lesson-row-num">{String(l.nn).padStart(2, '0')}</span>
                  <span className="lesson-row-main">
                    <span className="lesson-row-title">{l.title}</span>
                    <span className="lesson-row-summary">{l.summary}</span>
                    <span className="lesson-row-meta">
                      <span>{l.minutes} {t('min')}</span>
                      <span>{LEVEL_LABEL[l.level] ?? l.level}</span>
                      <span>{count(l.stepCount, 'step')}</span>
                    </span>
                  </span>
                  <LessonThumb lessonKey={l.key} />
                  <ProgressRing ratio={lessonRatio(p, l.stepCount)} done={p?.completed} size={26} />
                </a>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

/** Bounds of the blocks and plates only (thumbnails leave the text out). */
function blockBounds(scene: ResolvedScene) {
  const L = sceneLayout(scene);
  const boxes = [...[...L.nodes.values()].map((n) => polyBox(n.sil)), ...L.zones.map((z) => polyBox(z.poly))];
  if (!boxes.length) return null;
  const x0 = Math.min(...boxes.map((b) => b.x)), y0 = Math.min(...boxes.map((b) => b.y));
  const x1 = Math.max(...boxes.map((b) => b.x + b.w)), y1 = Math.max(...boxes.map((b) => b.y + b.h));
  const pad = 30;
  let w = x1 - x0 + pad * 2, h = y1 - y0 + pad * 2;
  // a fixed 16:10 frame, centred
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  if (w / h > 1.6) h = w / 1.6; else w = h * 1.6;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}

/** A small, still picture of a lesson's first diagram (blocks only). */
function LessonThumb({ lessonKey }: { lessonKey: string }) {
  const [scene, setScene] = useState<ResolvedScene | null>(null);
  useEffect(() => {
    let alive = true;
    loadLesson(lessonKey)
      .then((l) => {
        const first = resolveLessonScenes(l.steps).find(Boolean);
        if (alive && first) setScene(first);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [lessonKey]);
  const bounds = useMemo(() => (scene ? blockBounds(scene) : null), [scene]);
  return (
    <span className="lesson-thumb" aria-hidden="true">
      {scene && bounds && <SceneView scene={scene} bounds={bounds} reduced stepKey={0} legend={false} compact />}
    </span>
  );
}

export function NotFound({ what }: { what: 'module' | 'lesson' }) {
  return (
    <div className="page">
      <div className="empty-state">
        <UiIcon name="search" size={22} />
        <div>
          <p className="empty-title">{t(what === 'module' ? 'nf.module' : 'nf.lesson')}</p>
          <p className="muted">
            {t('nf.text')} <a href={href.home()}>{t('nf.home')}</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

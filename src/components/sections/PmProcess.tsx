'use client';

import { useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';
import { pmLegend, pmPhases, pmProcessIntro, pmTagLabels, pmTrackingTools } from '@/data/pmProcess';
import type { PmPhase, PmPhaseTag } from '@/types/content';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './PmProcess.module.css';

/** Must match the breakpoint in PmProcess.module.css. */
const VERTICAL_QUERY = '(max-width: 900px)';

/** true on narrow screens. Server render (and first paint) assumes desktop; CSS already handles the layout. */
function useIsVertical() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(VERTICAL_QUERY);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(VERTICAL_QUERY).matches,
    () => false,
  );
}

const tagClass: Record<PmPhaseTag, string> = { 'hands-on': styles.handsOn, learned: styles.learned };

function Tag({ tag }: { tag: PmPhaseTag }) {
  return <span className={`${styles.tag} ${tagClass[tag]}`}>{pmTagLabels[tag]}</span>;
}

function PhaseDetails({ phase, index }: { phase: PmPhase; index: number }) {
  return (
    <>
      <div className={styles.panelHead}>
        <p className={styles.phaseCount}>
          Phase {index + 1} of {pmPhases.length}
        </p>
        <h3>{phase.name}</h3>
        <Tag tag={phase.tag} />
      </div>
      <div className={styles.panelGrid}>
        <div className={styles.block}>
          <h4>What I do</h4>
          <p>{phase.whatIDo}</p>
        </div>
        <div className={styles.block}>
          <h4>Documents I produce</h4>
          <ul className={styles.docs}>
            {phase.documents.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </div>
        <div className={styles.block}>
          <h4>Who I work with</h4>
          <p>{phase.workWith}</p>
        </div>
      </div>
    </>
  );
}

/**
 * 8-phase project timeline.
 * - Desktop: horizontal tabs (arrow keys / Home / End move and select; Tab moves into the panel).
 * - Narrow screens: vertical list; each step is a button that opens its details right below it.
 */
export default function PmProcess() {
  const [active, setActive] = useState(0);
  const vertical = useIsVertical();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const tabId = (i: number) => `${uid}-step-${i}`;
  const panelId = `${uid}-panel`;
  const last = pmPhases.length - 1;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    buttons.current[next]?.focus();
    if (!vertical) setActive(next); // tabs select on focus; the vertical list waits for Enter/Space
  };

  const progress = { '--p': active / last } as CSSProperties;

  const panel = (
    <div
      key={active} // re-mount so the fade-in plays on every change
      id={panelId}
      className={styles.panel}
      role={vertical ? 'region' : 'tabpanel'}
      aria-labelledby={tabId(active)}
      tabIndex={vertical ? undefined : 0}
    >
      <PhaseDetails phase={pmPhases[active]} index={active} />
    </div>
  );

  const List = vertical ? 'ol' : 'div';
  const Item = vertical ? 'li' : 'div';

  return (
    <Section id="pm-process">
      <SectionTitle lead="How I Manage a Project," highlight="End to End" subtitle={pmProcessIntro} />

      <Reveal className={styles.wrap}>
        <div className={styles.timelineBox} style={progress}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.progress} />
        </span>
        <List
          className={styles.timeline}
          {...(vertical ? { 'aria-label': 'Project phases' } : { role: 'tablist', 'aria-label': 'Project phases' })}
        >
          {pmPhases.map((phase, i) => {
            const isActive = i === active;
            return (
              <Item key={phase.name} className={`${styles.step} ${isActive ? styles.active : ''} ${i < active ? styles.done : ''}`}>
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  id={tabId(i)}
                  type="button"
                  className={styles.stepBtn}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  aria-controls={panelId}
                  {...(vertical
                    ? { 'aria-expanded': isActive }
                    : { role: 'tab', 'aria-selected': isActive, tabIndex: isActive ? 0 : -1 })}
                >
                  <span className={styles.num} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className={styles.stepText}>
                    <span className={styles.name}>{phase.name}</span>
                    <Tag tag={phase.tag} />
                  </span>
                </button>
                {vertical && isActive && panel}
              </Item>
            );
          })}
        </List>
        </div>

        {!vertical && panel}

        <p className={styles.legend}>
          <span className={`${styles.dot} ${styles.handsOnDot}`} aria-hidden="true" />
          <span className={`${styles.dot} ${styles.learnedDot}`} aria-hidden="true" />
          {pmLegend}
        </p>

        <div className={styles.tools}>
          <span className={styles.toolsLabel}>Tracked throughout</span>
          <ul>
            {pmTrackingTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

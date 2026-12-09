/**
 * Shapes of the content used across the site.
 * Text fields may use **double asterisks** to make words bold (see RichText).
 */

export type NavLink = { label: string; href: string; cta?: boolean };

export type Stat = { value: number; suffix?: string; label: string };

export type InfoCard = {
  icon: string;
  title: string;
  text: string;
  /** Optional image (e.g. a badge PNG in /public). Shown instead of the emoji icon. */
  image?: string;
  /** Optional extra lines under the text (e.g. issue/expiry dates, credential ID). */
  details?: string[];
  /** Optional small topic pills (e.g. what a course covers). */
  tags?: string[];
  /** Optional link shown at the bottom of the card (e.g. to verify a credential). */
  link?: { label: string; href: string };
};

export type JourneyStep = {
  icon: string;
  title: string;
  tag: string;
  text: string;
  isNext?: boolean;
};

export type AiFocusItem = { icon: string; title: string; text: string; tag: string };

export type Skill = { icon: string; name: string };

export type SkillGroup = { icon: string; title: string; items: string };

export type Job = {
  role: string;
  company: string;
  dates: string;
  /** Optional one-line impact summary shown above the bullets. */
  summary?: string;
  points: string[];
  /** Optional extra bullets, shown in a collapsed "More highlights" list. */
  moreHighlights?: string[];
};

/**
 * One case study card. A text field starting with "TODO" is shown
 * as a dashed placeholder until you fill it in.
 */
export type CaseStudy = {
  /** Small label at the top of the card. */
  badge: string;
  title: string;
  oneLiner: string;
  whatIDid: string;
  /** Optional measured outcome, shown highlighted. */
  result?: string;
  keyInsight: string;
  skills: string[];
  /** Always shown: what the work is (and is not) based on. */
  evidenceNote: string;
  /** Path in /public, e.g. '/case-studies/x.pdf'. Omit to hide the PDF buttons. */
  pdf?: string;
};

/** "hands-on" = from work experience; "learned" = from PM training, case studies and sample documents. */
export type PmPhaseTag = 'hands-on' | 'learned';

/** One phase of the "How I Manage a Project" timeline. */
export type PmPhase = {
  name: string;
  tag: PmPhaseTag;
  whatIDo: string;
  documents: string[];
  workWith: string;
};

/** A downloadable PM document. Leave `pdf` empty to show "Coming soon". */
export type PmDocument = {
  icon: string;
  title: string;
  description: string;
  /** Path to the PDF in /public, e.g. '/docs/sample-brd.pdf'. Empty = coming soon. */
  pdf?: string;
};

export type Project = {
  title: string;
  badge: string;
  stack: string;
  description: string;
};

export type ContactLink = {
  label: string;
  href: string;
  icon?: string;
  external?: boolean;
  /** Show the download icon before the label. */
  isDownload?: boolean;
  /** Show a brand logo before the label. */
  brand?: 'linkedin' | 'github';
};

/** A word floating in the background; position values are CSS lengths like "14%". */
export type FloatingWord = {
  text: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay: string;
};

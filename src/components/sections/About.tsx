import { aboutCards, aboutChips, aboutParagraphs } from '@/data/profile';
import AiFocus from '@/components/sections/AiFocus';
import Chip from '@/components/ui/Chip';
import InfoCard from '@/components/ui/InfoCard';
import Reveal from '@/components/ui/Reveal';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './About.module.css';

export default function About() {
  return (
    <Section id="about">
      <SectionTitle lead="About" highlight="Me" />
      <div className={styles.grid}>
        <Reveal from="left" className={styles.text}>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>
              <RichText text={paragraph} />
            </p>
          ))}
          <div className={styles.chips}>
            {aboutChips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </div>
        </Reveal>

        <Reveal from="right" className={styles.cards}>
          {aboutCards.map((card) => (
            <InfoCard key={card.title} {...card} />
          ))}
        </Reveal>
      </div>

      <AiFocus />
    </Section>
  );
}

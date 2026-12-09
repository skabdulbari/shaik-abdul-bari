import { productSkills, skillGroups, techSkills } from '@/data/skills';
import type { SkillGroup } from '@/types/content';
import Marquee from '@/components/ui/Marquee';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';
import styles from './Skills.module.css';

function SkillGroupCard({ icon, title, items }: SkillGroup) {
  return (
    <Reveal className={styles.group}>
      <h3>
        <span aria-hidden="true">{icon}</span> {title}
      </h3>
      <p>{items}</p>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <Section id="skills" variant="alt">
      <SectionTitle lead="My" highlight="Skills" />

      <Marquee skills={productSkills} direction="right" label="Product skills" />
      <Marquee skills={techSkills} direction="left" tone="pink" label="Technical skills" />

      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <SkillGroupCard key={group.title} {...group} />
        ))}
      </div>
    </Section>
  );
}

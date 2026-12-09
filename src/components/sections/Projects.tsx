import { projects } from '@/data/projects';
import ProjectSlider from '@/components/ui/ProjectSlider';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionTitle from '@/components/ui/SectionTitle';

export default function Projects() {
  return (
    <Section id="projects" variant="alt">
      <SectionTitle lead="Featured" highlight="Projects" />
      <Reveal>
        <ProjectSlider projects={projects} />
      </Reveal>
    </Section>
  );
}

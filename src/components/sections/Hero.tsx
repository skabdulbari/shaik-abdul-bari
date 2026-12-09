import Image from 'next/image';
import photo from '@/assets/passport.jpg';
import { heroWords, profile, roles } from '@/data/profile';
import Button from '@/components/ui/Button';
import DownloadIcon from '@/components/ui/DownloadIcon';
import FloatingWords from '@/components/ui/FloatingWords';
import Particles from '@/components/ui/Particles';
import Typewriter from '@/components/ui/Typewriter';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <Particles className={styles.particles} />
      <div className={`${styles.blob} ${styles.b1}`} aria-hidden="true" />
      <div className={`${styles.blob} ${styles.b2}`} aria-hidden="true" />
      <FloatingWords words={heroWords} variant="hero" />

      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={`${styles.eyebrow} fade-in d1`}>👋 Hello, I&apos;m</p>
          <h1 className="fade-in d2">
            {profile.firstName} <span className="grad">{profile.lastName}</span>
          </h1>
          <p className={`${styles.role} fade-in d3`}>
            <Typewriter words={roles} />
          </p>
          <p className={`${styles.desc} fade-in d4`}>{profile.heroSummary}</p>
          <div className={`${styles.buttons} fade-in d5`}>
            <Button href="#case-studies">View Case Studies</Button>
            <Button href="#contact" variant="ghost">
              Contact Me
            </Button>
            <Button href={profile.resume} variant="ghost" external>
              <DownloadIcon />
              Download Resume
            </Button>
          </div>
        </div>

        <div className={`${styles.photo} fade-in d3`}>
          <div className={styles.ring} aria-hidden="true" />
          <div className={styles.photoFrame}>
            <Image
              src={photo}
              alt={profile.fullName}
              fill
              priority
              placeholder="blur"
              // Real circle size: 320px box minus the 18px ring inset each side (14px on phones)
              sizes="(max-width: 480px) 172px, (max-width: 900px) 214px, 284px"
            />
          </div>
        </div>
      </div>

      
    </section>
  );
}

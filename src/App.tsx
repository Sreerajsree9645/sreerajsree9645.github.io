import { MotionConfig } from 'motion/react';
import { ConnectButton } from './components/layout/ConnectButton/ConnectButton';
import { Footer } from './components/layout/Footer/Footer';
import { Header } from './components/layout/Header/Header';
import { ABOUT_CONTENT } from './content/about';
import { CAPABILITIES } from './content/capabilities';
import { EDUCATION } from './content/education';
import { EXPERIENCE } from './content/experience';
import { PROFILE } from './content/profile';
import { PROJECTS } from './content/projects';
import { SITE_META } from './content/site';
import { ENGINEERING_PRACTICES, KEY_TECH_MARQUEE, SKILL_GROUPS } from './content/skills';
import { useTheme } from './hooks/useTheme';
import { About } from './sections/About/About';
import { Capabilities } from './sections/Capabilities/Capabilities';
import { Contact } from './sections/Contact/Contact';
import { Education } from './sections/Education/Education';
import { Experience } from './sections/Experience/Experience';
import { Hero } from './sections/Hero/Hero';
import { SkillMarquee } from './sections/SkillMarquee/SkillMarquee';
import { Skills } from './sections/Skills/Skills';
import { Work } from './sections/Work/Work';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skipLink">
        Skip to content
      </a>

      <Header
        name={PROFILE.name}
        initials={PROFILE.initials}
        navItems={SITE_META.navItems}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero profile={PROFILE} />
        <SkillMarquee items={KEY_TECH_MARQUEE} />
        <About content={ABOUT_CONTENT} />
        <Capabilities items={CAPABILITIES} />
        <Skills groups={SKILL_GROUPS} practices={ENGINEERING_PRACTICES} />
        <Work projects={PROJECTS} />
        <Experience items={EXPERIENCE} />
        <Education items={EDUCATION} />
        <Contact profile={PROFILE} />
      </main>

      <Footer
        name={PROFILE.name}
        location={PROFILE.location}
        resumeUrl={PROFILE.resumeUrl}
        resumeFileName={PROFILE.resumeFileName}
        isResumeExternal={PROFILE.isResumeExternal}
      />

      <ConnectButton contacts={PROFILE.contacts} />
    </MotionConfig>
  );
}

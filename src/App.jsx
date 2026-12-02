import { ArrowUpRight } from 'lucide-react';
import { profile, projects } from './data/portfolio';
import { projectTranslations } from './data/portfolio.en';
import { LocaleContext, useCopy } from './localization';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionHeading from './components/SectionHeading';
import Project from './components/Project';
import Experience from './components/Experience';
import MoreWork from './components/MoreWork';
import Capabilities from './components/Capabilities';
import Contact from './components/Contact';

const englishProjects = projects.map(project => {
  const { linkLabels, ...translation } = projectTranslations[project.id];
  return {
    ...project,
    ...translation,
    links: project.links.map((link, index) => ({ ...link, label: linkLabels[index] })),
  };
});

export default function App({ language = 'ko' }) {
  return <LocaleContext.Provider value={language}><Portfolio /></LocaleContext.Provider>;
}

function Portfolio() {
  const copy = useCopy();
  return (
    <>
      <a className="skip-link" href="#main">{copy('본문으로 바로 가기', 'Skip to content')}</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <section id="projects" className="section container">
          <SectionHeading
            number="02"
            eyebrow="SELECTED WORK"
            title={copy('어떤 문제를, 어떻게 풀었는지.', 'The problems I worked on and how I solved them.')}
            description={copy('사용자 서비스와 업무 시스템에서 직접 구현한 대표 작업입니다.', 'Selected work I delivered for consumer products and internal systems.')}
          />
          <div className="project-list">
            {copy(projects, englishProjects).map((project) => <Project key={project.id} project={project} />)}
          </div>
        </section>
        <MoreWork />
        <Capabilities />
        <Contact />
      </main>
      <footer className="site-footer container">
        <a href="#top" className="footer-brand">DevShin.</a>
        <p>© {profile.englishName}</p>
        <a href="#top">{copy('처음으로', 'Back to top')}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </footer>
    </>
  );
}

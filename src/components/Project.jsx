import { Check, Plus } from 'lucide-react';
import { useCopy } from '../localization';
import AppMentions from './AppMentions';
import ExternalLink from './ExternalLink';
import ProjectVisual from './ProjectVisual';

export default function Project({ project }) {
  const copy = useCopy();
  return (
    <article id={project.id} className="project" tabIndex={-1} aria-labelledby={`${project.id}-name`}>
      <div className="project-copy">
        <div className="project-topline"><span className="project-number">/{project.number}</span><span>{project.category}</span></div>
        <p id={`${project.id}-name`} className="project-name">{project.name}</p>
        <h3>{project.title}</h3>
        <p className="project-description"><AppMentions text={project.description} currentApp={project.id} /></p>
        <p className="project-context">{project.context}</p>
        <dl className="project-role"><dt>{copy('담당', 'My role')}</dt><dd>{project.role}</dd></dl>
        <ul className="project-highlights">
          {project.highlights.map(item => (
            <li key={item}><Check size={15} aria-hidden="true" /><span><AppMentions text={item} currentApp={project.id} /></span></li>
          ))}
        </ul>
        <ul className="tags" aria-label={copy('사용 기술', 'Technologies used')}>
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-actions">
          <details className="case-study">
            <summary>
              {copy('구현 내용 살펴보기', 'View implementation details')}
              <span className="sr-only">: {project.name}</span><Plus size={16} aria-hidden="true" />
            </summary>
            <div className="case-study-body">
              {project.caseStudy.map(item => (
                <div key={item.label}>
                  <h4>{item.label}</h4>
                  <p><AppMentions text={item.text} currentApp={project.id} /></p>
                </div>
              ))}
            </div>
          </details>
          {project.links.length > 0 && (
            <div className="project-links">
              {project.links.map(link => <ExternalLink key={link.url} href={link.url}>{link.label}</ExternalLink>)}
            </div>
          )}
        </div>
      </div>
      <ProjectVisual kind={project.diagram} />
    </article>
  );
}

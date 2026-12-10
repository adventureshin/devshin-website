import { experience } from '../data/portfolio';
import { experienceTranslations } from '../data/portfolio.en';
import { useCopy } from '../localization';
import AppMentions from './AppMentions';
import ExternalLink from './ExternalLink';
import SectionHeading from './SectionHeading';

const englishExperience = experience.map(item => {
  const translation = experienceTranslations[item.id];
  return {
    ...item,
    ...translation,
    achievement: item.achievement && { ...item.achievement, ...translation.achievement },
  };
});

export default function Experience() {
  const copy = useCopy();
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <SectionHeading
          number="01"
          eyebrow="EXPERIENCE"
          title={copy('제품에서 시작해, 시스템으로.', 'From building products to running systems.')}
          description={copy('공동창업부터 서비스 출시와 운영까지, 맡은 일을 끝까지 이어온 경험.', 'My experience co-founding a company, launching products, and keeping services running.')}
        />
        <div className="experience-list">
          {copy(experience, englishExperience).map((item) => (
            <article className="experience-item" key={item.id}>
              <div className="experience-period">
                {item.period}
                {item.current && <span className="current-tag">{copy('재직 중', 'Current')}</span>}
              </div>
              <div className="experience-content">
                <div className="experience-title">
                  <h3>{item.company}</h3>
                  {item.url && (
                    <ExternalLink href={item.url}>
                      <span className="sr-only">{item.company} </span>{copy('웹사이트', 'Website')}
                    </ExternalLink>
                  )}
                </div>
                <p className="experience-role">{item.role}</p>
                <p className="experience-description"><AppMentions text={item.description} /></p>
                {item.workAreas && (
                  <div className="experience-work-areas">
                    {item.workAreas.map(({ id, title, text }) => (
                      <div key={title} id={id}>
                        <h4>{title}</h4>
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>
                )}
                {item.details && <ul>{item.details.map((detail) => <li key={detail}><span><AppMentions text={detail} /></span></li>)}</ul>}
                {item.achievement && (
                  <div className="experience-achievement">
                    <p className="achievement-label">{copy('회사 성과', 'Company milestone')} / {item.achievement.date}</p>
                    <h4>{item.achievement.title}</h4>
                    <p>{item.achievement.description}</p>
                    <ExternalLink href={item.achievement.sourceUrl}>{copy('투자 유치 기사', 'Funding coverage')}</ExternalLink>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

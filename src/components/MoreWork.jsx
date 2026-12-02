import { moreWork } from '../data/portfolio';
import { moreWorkTranslations } from '../data/portfolio.en';
import { useCopy } from '../localization';
import AppMentions from './AppMentions';
import ExternalLink from './ExternalLink';

const asset = name => `${import.meta.env.BASE_URL}${name}`;
const englishMoreWork = moreWork.map(item => ({ ...item, ...moreWorkTranslations[item.id] }));

export default function MoreWork() {
  const copy = useCopy();
  return (
    <section className="section container" aria-labelledby="more-work-title">
      <div className="more-work-heading">
        <p className="eyebrow">MORE WORK</p>
        <h2 id="more-work-title">{copy('다양한 제품을 만들며 쌓은 경험.', 'Other products I’ve built.')}</h2>
      </div>
      <div className="more-work-list">
        {copy(moreWork, englishMoreWork).map(item => (
          <article id={item.id} key={item.id} className="more-work-item" tabIndex={-1} aria-labelledby={`${item.id}-name`}>
            <div className="work-identity">
              {item.image ? <img src={asset(item.image)} width="48" height="48" alt="" loading="lazy" /> : <span className="work-monogram" aria-hidden="true">D.</span>}
              <div><h3 id={`${item.id}-name`}>{item.name}</h3><p>{item.type}</p></div>
            </div>
            <div className="work-description">
              <p><AppMentions text={item.description} currentApp={item.id} /></p><span>{item.stack}</span>
            </div>
            {item.url ? (
              <ExternalLink href={item.url}><span className="sr-only">{item.name} </span>{item.linkLabel}</ExternalLink>
            ) : <span className="work-context">{copy('개발·운영 경험', 'Development and operations')}</span>}
          </article>
        ))}
      </div>
    </section>
  );
}

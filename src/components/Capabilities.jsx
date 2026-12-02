import { capabilities } from '../data/portfolio';
import { capabilityDescriptions } from '../data/portfolio.en';
import { useCopy } from '../localization';
import SectionHeading from './SectionHeading';

export default function Capabilities() {
  const copy = useCopy();
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionHeading number="03" eyebrow="CAPABILITIES" title={copy('기술을 연결해 만드는 것들.', 'What I build.')} />
        <div className="capability-grid">
          {capabilities.map(item => (
            <article className="capability" key={item.name}>
              <span className="capability-number">{item.number}</span>
              <h3>{item.name}</h3>
              <p>{copy(item.description, capabilityDescriptions[item.number])}</p>
              <ul className="tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="education">
          <div>
            <p className="eyebrow">EDUCATION</p>
            <h3>{copy('연세대학교', 'Yonsei University')}</h3>
            <p>{copy('건축공학 학사 · 2024.02 졸업', 'Bachelor’s degree in Architectural Engineering · February 2024')}</p>
          </div>
          <div>
            <p className="eyebrow">AWARDS</p>
            <ul>
              <li><span>2021</span>{copy('구조물 내진 설계 대회 · 국토교통부장관상', 'Seismic Design Competition · Minister of Land, Infrastructure and Transport Award')}</li>
              <li><span>2022</span>{copy('LH 대학(원)생 부동산 금융 논문 공모전 · 우수상', 'LH Real Estate Finance Paper Competition for university and graduate students · Excellence Award')}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

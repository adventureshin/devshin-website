import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useCopy } from '../localization';
import AppMentions from './AppMentions';

export default function Hero() {
  const copy = useCopy();
  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow">YOUNGJAE SHIN / SOFTWARE ENGINEER</p>
          <h1 id="hero-title">{copy('사용자 서비스부터', 'From consumer apps')}<br /><span>{copy('업무 시스템까지.', 'to internal systems.')}</span></h1>
          <p className="hero-description">
            {copy(
              <>API와 데이터, 운영 환경을 함께 설계하는<br className="desktop-break" /> 개발자 신영재입니다. 대규모 사용자 서비스와<br className="desktop-break" /> 업무 자동화, AI 검색 시스템을 만들어왔습니다.</>,
              'I’m Youngjae Shin, a software engineer who designs APIs, data pipelines, and the infrastructure they run on. I’ve built consumer services at scale, workflow automation, and AI search systems.'
            )}
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">{copy('경력 살펴보기', 'View experience')}<ArrowDown size={17} aria-hidden="true" /></a>
            <a className="button button-secondary" href={`mailto:${profile.email}`}>{copy('이메일로 연락하기', 'Email me')}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <p className="current-role"><span className="status-dot" aria-hidden="true" />Software Engineer @ Contents Technologies</p>
        </div>
        <aside className="hero-notes" aria-label={copy('주요 경험', 'Experience highlights')}>
          <p className="eyebrow">BUILD. CONNECT. OPERATE.</p>
          <div className="hero-note">
            <span className="note-index">01 / OWNERSHIP</span>
            <h2>{copy('출시와 운영까지 책임집니다.', 'I build, launch, and run services.')}</h2>
            <p><AppMentions text={copy(
              'Unboxers 공동창업자로 두 서비스의 백엔드를 맡아, Deco My Tree와 HYPE를 각각 한 달 안에 출시했습니다.',
              'As a co-founder of Unboxers, I led backend development for Deco My Tree and HYPE. We built and launched each app within a month.'
            )} /></p>
          </div>
          <div className="hero-note">
            <span className="note-index">02 / SYSTEMS</span>
            <h2>{copy('업무를 연결하는 시스템.', 'Tools for day-to-day work.')}</h2>
            <p>{copy('재무팀이 AI와 대화하며 업무 도구를 직접 만드는 플랫폼을 개발했습니다. 재무실사에서는 회계법인 실무자가 AI에 매출을 물어보고 근거 문서까지 확인할 수 있도록 사내 MCP를 구축했습니다.', 'I built a platform where finance staff create tools by describing their work to AI. For due diligence, I built an internal MCP server so accountants could ask AI about revenue and check the documents behind each figure.')}</p>
          </div>
          <div className="notes-foot"><span>devshin.dev</span><span>Backend / Data / AI</span></div>
        </aside>
      </div>
      <div className="evidence-strip" aria-label={copy('주요 경력 근거', 'Career highlights')}>
        <div><strong>{copy('600만', '6M')}<span>+</span></strong><p><AppMentions text={copy('Deco My Tree 서비스 이용자', 'Deco My Tree users')} /></p></div>
        <div><strong>{copy('1위', 'No. 1')}</strong><p><AppMentions text={copy('HYPE 한국 앱스토어 전체', 'HYPE on Korea’s App Store')} /><br />{copy('2023년 · 17일간 유지', '17 days in 2023')}</p></div>
        <div><strong>{copy('1개월', '1 month')}</strong><p><AppMentions text="Deco My Tree · HYPE" /><br />{copy('각각 개발부터 출시까지', 'To build and launch each app')}</p></div>
        <div><strong>{copy('10개', '10')}<span>+</span></strong><p>{copy('Unboxers 서비스 백엔드', 'Unboxers backends')}<br />{copy('설계·개발·운영 담당', 'Designed, built, and operated')}</p></div>
      </div>
    </section>
  );
}

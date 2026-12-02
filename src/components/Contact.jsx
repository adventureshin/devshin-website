import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useCopy } from '../localization';
import ExternalLink from './ExternalLink';

export default function Contact() {
  const copy = useCopy();
  const [copyState, setCopyState] = useState('idle');
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyState('idle'), 4000);
  };

  const feedback = {
    idle: '',
    copied: copy('이메일 주소를 클립보드에 복사했습니다.', 'Email address copied to the clipboard.'),
    error: copy('복사하지 못했습니다. 위 이메일 주소를 직접 선택해 주세요.', 'Couldn’t copy the email address. You can select it above.'),
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">LET’S BUILD SOMETHING</p>
          <h2>{copy('함께 만들 일이 있다면,', 'Have something in mind?')}<br />{copy('이야기 나눠요.', 'Let’s talk.')}</h2>
          <p className="contact-description">{copy('제품과 시스템, 새로운 협업에 관한 이야기를 환영합니다.', 'I’m happy to talk about products, systems, and new collaborations.')}</p>
        </div>
        <div className="contact-actions">
          <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={22} aria-hidden="true" />{profile.email}<ArrowUpRight size={23} aria-hidden="true" /></a>
          <div className="contact-secondary">
            <button type="button" className="copy-email" onClick={copyEmail}>
              {copyState === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copyState === 'copied' ? copy('복사했습니다', 'Copied') : copy('이메일 복사', 'Copy email')}
            </button>
            <ExternalLink href={profile.linkedin}><Linkedin size={17} aria-hidden="true" />LinkedIn</ExternalLink>
          </div>
          <p className="copy-feedback" role="status">{feedback[copyState]}</p>
        </div>
      </div>
    </section>
  );
}

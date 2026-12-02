import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Linkedin, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useCopy, useLocale } from '../localization';
import ExternalLink from './ExternalLink';
const navLinks = [
  { ko: '경력', en: 'Experience', href: '#experience' },
  { ko: '프로젝트', en: 'Projects', href: '#projects' },
  { ko: '기술', en: 'Skills', href: '#skills' },
  { ko: '연락', en: 'Contact', href: '#contact' },
];
export default function Header() {
  const copy = useCopy();
  const language = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);
  return <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={copy('DevShin, 처음으로', 'DevShin, back to top')}><img className="brand-mark" src="/brand-mark.svg" alt="" width="44" height="32" aria-hidden="true" /><span>DevShin<span className="brand-period">.</span></span></a>
        <nav className="desktop-nav" aria-label={copy('주요 메뉴', 'Main navigation')}>{navLinks.map(link => <a key={link.href} href={link.href}>{link[language]}</a>)}</nav>
        <ExternalLink href={profile.linkedin} className="header-social"><Linkedin size={17} aria-hidden="true" />LinkedIn</ExternalLink>
        <nav className="language-toggle" aria-label={copy('언어 선택', 'Language')}>
          <a href="/" lang="ko" hrefLang="ko" aria-current={language === 'ko' ? 'page' : undefined}>한국어</a>
          <a href="/en/" lang="en" hrefLang="en" aria-current={language === 'en' ? 'page' : undefined}>English</a>
        </nav>
        <button ref={buttonRef} className="menu-toggle" type="button" aria-label={menuOpen ? copy('메뉴 닫기', 'Close menu') : copy('메뉴 열기', 'Open menu')} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav container" aria-label={copy('모바일 메뉴', 'Mobile navigation')} hidden={!menuOpen}>{navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link[language]}<ArrowUpRight size={16} aria-hidden="true" /></a>)}<ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></nav>
    </header>;
}

import { ArrowUpRight } from 'lucide-react';
import { useCopy } from '../localization';
export default function ExternalLink({
  href,
  children,
  className = ''
}) {
  const copy = useCopy();
  return <a href={href} target="_blank" rel="noopener noreferrer" className={`external-link ${className}`}>{children}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">{copy(' (새 탭)', ' (new tab)')}</span></a>;
}

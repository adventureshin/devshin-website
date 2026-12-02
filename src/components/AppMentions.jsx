const appTargets = {
  'Deco My Tree': 'deco-my-tree',
  HYPE: 'hype',
  'Legalize KR': 'legal-rag',
  Concept: 'concept',
  Uphill: 'uphill',
  '이등급 사관학원': 'inbrain',
  'Idegup Academy': 'inbrain',
};

// ASCII word boundaries keep matches out of other English words while allowing Korean particles.
const appNames = new RegExp(`(?<![a-zA-Z0-9])(${Object.keys(appTargets).join('|')})(?![a-zA-Z0-9])`, 'g');

export default function AppMentions({ text, currentApp }) {
  return text.split(appNames).map((part, index) =>
    index % 2 && appTargets[part] !== currentApp
      ? <a key={index} className="app-link" href={`#${appTargets[part]}`}>{part}</a>
      : part
  );
}

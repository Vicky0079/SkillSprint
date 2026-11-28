// SkillSprint brand logo (icon + wordmark).
// Usage: <Logo size={40} />  |  <Logo iconOnly />  |  <Logo light />  (white wordmark for blue backgrounds)
export const LogoIcon = ({ size = 40, className = '', light = false }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-label="SkillSprint">
    <defs>
      <linearGradient id="ss-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b82f6" /><stop offset="1" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill={light ? '#ffffff' : 'url(#ss-bg)'} />
    <path d="M38 12 C41 11 43 13 41 16 L25 30 C23 32 25 33 27 32 L33 29 C31 32 29 33 27 35 L22 34 C19 33 19 31 21 29 Z" fill={light ? '#2563eb' : '#ffffff'} />
    <path d="M42 29 C46 28 48 31 45 33 L28 48 C25 51 22 52 23 50 L33 38 C35 36 33 35 31 36 L26 38 C30 35 36 31 42 29 Z" fill={light ? '#60a5fa' : '#bfdbfe'} />
  </svg>
);

const Logo = ({ size = 40, iconOnly = false, textClass = 'text-xl', light = false }) => (
  <span className="flex items-center gap-2.5">
    <LogoIcon size={size} light={light} />
    {!iconOnly && (
      <span className={`${textClass} font-extrabold tracking-tight`}>
        <span className={light ? 'text-white' : 'text-slate-900'}>Skill</span>
        <span className={light ? 'text-blue-200' : 'text-blue-600'}>Sprint</span>
      </span>
    )}
  </span>
);

export default Logo;

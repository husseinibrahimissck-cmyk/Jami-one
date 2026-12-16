import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';

export function Avatar({ src, name, size = 'w-11 h-11', ring = false }: { src?: string; name: string; size?: string; ring?: boolean }) {
  const [err, setErr] = useState(false);
  const initials = name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className={`${size} rounded-full overflow-hidden shrink-0 bg-brand-purple-soft flex items-center justify-center ${ring ? 'ring-2 ring-brand-orange ring-offset-2' : ''}`}>
      {src && !err ? (
        <img src={src} alt={name} className="w-full h-full object-cover" onError={() => setErr(true)} loading="lazy" />
      ) : (
        <span className="text-brand-purple font-semibold text-xs">{initials || <Users size={16} />}</span>
      )}
    </div>
  );
}

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="jmii-badge" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6B34D6" />
          <stop offset="1" stopColor="#5424A8" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="13" fill="url(#jmii-badge)" />
      <rect x="1" y="1" width="46" height="46" rx="13" stroke="#FF8A24" strokeOpacity="0.9" strokeWidth="2" />
      {/* family circle: three interlocking bonds */}
      <circle cx="24" cy="16.5" r="5" stroke="#FFD9B8" strokeWidth="2.4" />
      <circle cx="17" cy="29" r="5" stroke="#FFD9B8" strokeWidth="2.4" />
      <circle cx="31" cy="29" r="5" stroke="#FF8A24" strokeWidth="2.4" />
      <path d="M21.5 20.5 19 25M26.5 20.5 29 25M22 29h4" stroke="#FFD9B8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 31.5c1.6 3.2 4.4 4.6 7.5 4.2" stroke="#FF8A24" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const text = size === 'sm' ? 'text-base' : 'text-xl';
  const iconSize = size === 'sm' ? 22 : 28;
  return (
    <Link to="/" className="flex items-center gap-2">
      <LogoMark size={iconSize} />
      <span className={`${text} font-display font-extrabold tracking-tight`}>
        <span className="text-brand-purple">JAMII</span> <span className="text-brand-orange">ONE</span>
      </span>
    </Link>
  );
}

export function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div className={`${className} bg-gradient-to-br from-brand-purple-soft to-brand-orange-soft flex items-center justify-center`}>
        <Users className="text-brand-purple-300" size={32} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setErr(true)} loading="lazy" />;
}

export function EmptyState({ icon: Icon, title, subtitle }: { icon: typeof Users; title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-brand-purple-soft flex items-center justify-center mb-4">
        <Icon className="text-brand-purple" size={28} />
      </div>
      <p className="font-semibold text-brand-ink">{title}</p>
      <p className="text-sm text-brand-inkLight mt-1 max-w-xs">{subtitle}</p>
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display font-bold text-lg text-brand-ink px-1">{children}</h2>;
}

export function DemoBadge({ label = 'Demo' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide bg-brand-orange-soft text-brand-orange-dark px-2 py-0.5 rounded-full">
      {label}
    </span>
  );
}

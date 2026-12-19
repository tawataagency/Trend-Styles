import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl && (
        <span
          className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#f7dadf] ring-1 ${
            isLightText ? 'ring-white/25' : 'ring-[var(--brand-border)]'
          } ${compact ? 'w-9 h-9' : 'w-11 h-11'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`${BRAND.persianName} - ${BRAND.latinName}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[11px] font-medium tracking-[0.12em] mt-1 ${
              isLightText ? 'text-[#f2cbd3]' : 'text-[var(--brand-primary)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}

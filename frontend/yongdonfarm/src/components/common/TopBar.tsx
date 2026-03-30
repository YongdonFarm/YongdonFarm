import { type ReactNode } from 'react';

interface TopBarProps {
  title: string;
  subtitle?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  centerTitle?: boolean;
  compact?: boolean;
}

const TopBar = ({
  title,
  subtitle,
  leftSlot,
  rightSlot,
  centerTitle = false,
  compact = false,
}: TopBarProps) => {
  if (centerTitle) {
    return (
      <header className="flex items-center justify-between px-5 pt-6">
        <div className="flex w-12 items-center justify-start">{leftSlot}</div>
        <div className="flex-1 text-center">
          <h1 className="text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h1>
          {subtitle ? (
            <p className="mt-1 text-sm font-semibold leading-snug text-[var(--yd-text-soft)]">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="flex w-12 items-center justify-end">{rightSlot}</div>
      </header>
    );
  }

  return (
    <header
      className={`flex items-start justify-between gap-4 px-5 ${
        compact ? 'min-h-[72px] items-center py-4' : 'pt-8'
      }`}
    >
      {leftSlot ? <div className="shrink-0">{leftSlot}</div> : null}
      <div className="flex-1">
        {subtitle ? (
          <p className="text-sm font-semibold leading-snug text-[var(--yd-text-soft)]">{subtitle}</p>
        ) : null}
        <h1
          className={`font-black leading-tight tracking-[-0.03em] text-[var(--yd-text)] ${
            compact ? 'text-[1.45rem]' : 'mt-2 text-[1.65rem]'
          }`}
        >
          {title}
        </h1>
      </div>

      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </header>
  );
};

export default TopBar;

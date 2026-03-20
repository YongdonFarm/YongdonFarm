import { type ReactNode } from 'react';

interface TopBarProps {
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

const TopBar = ({ title, subtitle, rightSlot }: TopBarProps) => {
  return (
    <header className="flex items-start justify-between px-5 pt-8">
      <div>
        {subtitle && (
          <p className="text-sm font-semibold leading-snug text-[var(--yd-text-soft)]">
            {subtitle}
          </p>
        )}
        <h1 className="mt-2 text-[1.65rem] font-black leading-tight tracking-[-0.03em] text-[var(--yd-text)]">
          {title}
        </h1>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </header>
  );
};

export default TopBar;

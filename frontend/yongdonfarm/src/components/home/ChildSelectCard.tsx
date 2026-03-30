import BaseCard from '@/components/common/BaseCard.tsx';
import Avatar from '@/components/common/Avatar.tsx';
import clsx from 'clsx';

interface ChildSelectCardProps {
  name: string;
  imageUrl: string;
  subtitle?: string;
  badgeLabel?: string;
  selected?: boolean;
  onClick?: () => void;
}

const ChildSelectCard = ({
  name,
  imageUrl,
  subtitle,
  badgeLabel,
  selected = false,
  onClick,
}: ChildSelectCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-full w-full text-left transition-transform hover:-translate-y-1"
    >
      <BaseCard
        className={clsx(
          'relative h-full min-h-[180px] overflow-hidden p-0',
          selected && 'ring-4 ring-[#ecd37e]'
        )}
      >
        <div className="absolute inset-x-0 top-0 h-3 bg-[linear-gradient(90deg,_#f2d96d_0%,_#c89a44_100%)]" />

        <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 px-4 py-5">
          <div className="rounded-[24px] bg-[linear-gradient(180deg,_#fff1bc_0%,_#f4e4a5_100%)] p-3 shadow-[inset_0_-8px_20px_rgba(170,128,28,0.08)]">
            <Avatar src={imageUrl} alt={name} size="lg" />
          </div>

          {badgeLabel && (
            <span className="rounded-full border border-[var(--yd-border)] bg-[rgba(255,250,240,0.92)] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.08em] text-[var(--yd-accent)]">
              {badgeLabel}
            </span>
          )}

          <div className="text-center">
            <p className="text-[1.15rem] font-black text-[var(--yd-text)] sm:text-[1.25rem]">{name}</p>
            {subtitle && (
              <p className="mt-1.5 text-[12px] font-semibold leading-5 text-[var(--yd-text-soft)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </BaseCard>
    </button>
  );
};

export default ChildSelectCard;

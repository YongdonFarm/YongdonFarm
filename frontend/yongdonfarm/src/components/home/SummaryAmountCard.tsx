import BaseCard from '@/components/common/BaseCard.tsx';
import ActionButton from '@/components/common/ActionButton.tsx';

interface SummaryAmountCardProps {
  title: string;
  subtitle?: string;
  amount: string;
  actions: { label: string; onClick?: () => void }[];
}

const SummaryAmountCard = ({
  title,
  subtitle,
  amount,
  actions,
}: SummaryAmountCardProps) => {
  return (
    <BaseCard
      className="relative overflow-hidden space-y-4 border-[rgba(223,191,105,0.62)] bg-[linear-gradient(180deg,rgba(255,252,240,1)_0%,rgba(255,244,201,0.98)_100%)] shadow-[0_20px_38px_rgba(170,130,39,0.14)]"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-[40px] bg-[radial-gradient(circle_at_top_right,rgba(241,212,101,0.5)_0%,rgba(241,212,101,0.2)_50%,rgba(241,212,101,0)_80%)]" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.25rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-2 text-[0.88rem] font-semibold text-[rgba(63,44,28,0.52)]">
              {subtitle}
            </p>
          ) : null}
        </div>

        <strong className="shrink-0 whitespace-nowrap text-right text-[clamp(1.35rem,5.6vw,2.1rem)] font-black leading-none tracking-[-0.04em] text-[var(--yd-text)]">
          {amount}
        </strong>
      </div>

      <div className={`grid gap-3 ${actions.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {actions.map((action, index) => (
          <ActionButton
            key={action.label}
            onClick={action.onClick}
            className={
              index === 0
                ? 'border-[rgba(223,191,105,0.56)] bg-[linear-gradient(180deg,#ffe88f_0%,#f4d45d_100%)] text-[rgba(63,44,28,0.94)] shadow-[0_14px_24px_rgba(170,130,39,0.14)]'
                : 'border-[rgba(223,191,105,0.36)] bg-[rgba(255,252,240,0.96)] text-[rgba(63,44,28,0.84)] shadow-[0_10px_18px_rgba(121,93,36,0.06)]'
            }
          >
            {action.label}
          </ActionButton>
        ))}
      </div>
    </BaseCard>
  );
};

export default SummaryAmountCard;

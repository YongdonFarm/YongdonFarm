import BaseCard from '@/components/common/BaseCard';
import ActionButton from '@/components/common/ActionButton';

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
    <BaseCard tone="yellow" className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[1.35rem] font-black text-[var(--yd-text)]">{title}</h3>
          {subtitle && <p className="mt-2 text-sm font-semibold text-[#6f583a]">{subtitle}</p>}
        </div>

        <strong className="text-[1.7rem] font-black text-[var(--yd-text)]">{amount}</strong>
      </div>

      <div className={`grid gap-3 ${actions.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {actions.map((action) => (
          <ActionButton key={action.label} onClick={action.onClick}>
            {action.label}
          </ActionButton>
        ))}
      </div>
    </BaseCard>
  );
};

export default SummaryAmountCard;

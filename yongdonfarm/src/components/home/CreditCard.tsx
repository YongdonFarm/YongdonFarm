import BaseCard from '@/components/common/BaseCard';
import ScoreRing from '@/components/common/ScoreRing';

interface CreditCardProps {
  title: string;
  score: number;
  rankLabel: string;
}

const CreditCard = ({ title, score, rankLabel }: CreditCardProps) => {
  return (
    <BaseCard className="flex items-center gap-6">
      <ScoreRing score={score} />

      <div className="flex-1">
        <p className="text-sm font-semibold text-[var(--yd-text-soft)]">{title}</p>
        <h3 className="mt-3 text-[1.7rem] font-black text-[var(--yd-text)]">{rankLabel}</h3>
      </div>
    </BaseCard>
  );
};

export default CreditCard;

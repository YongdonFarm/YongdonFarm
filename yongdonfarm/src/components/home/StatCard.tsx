import BaseCard from '@/components/common/BaseCard';

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard = ({ title, value }: StatCardProps) => {
  return (
    <BaseCard className="flex min-h-[180px] flex-col justify-between">
      <p className="text-xl font-bold leading-snug text-slate-900">{title}</p>
      <strong className="self-end text-4xl font-extrabold text-slate-900">
        {value}
      </strong>
    </BaseCard>
  );
};

export default StatCard;
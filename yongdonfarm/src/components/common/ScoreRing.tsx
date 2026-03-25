import CreditStage1Icon from '@/assets/icons/credit-1.svg?react';
import CreditStage2Icon from '@/assets/icons/credit-2.svg?react';
import CreditStage3Icon from '@/assets/icons/credit-3.svg?react';
import CreditStage4Icon from '@/assets/icons/credit-4.svg?react';
import CreditStage5Icon from '@/assets/icons/credit-5.svg?react';

interface ScoreRingProps {
  score: number;
}

const getCreditStage = (score: number) => {
  if (score < 200) return 1;
  if (score < 400) return 2;
  if (score < 700) return 3;
  if (score < 900) return 4;
  return 5;
};

const scoreRingIcons = {
  1: CreditStage1Icon,
  2: CreditStage2Icon,
  3: CreditStage3Icon,
  4: CreditStage4Icon,
  5: CreditStage5Icon,
} as const;

const ScoreRing = ({ score }: ScoreRingProps) => {
  const normalizedScore = Math.max(0, Math.min(score, 1000));
  const stage = getCreditStage(normalizedScore);
  const Icon = scoreRingIcons[stage];

  return (
    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
      <Icon className="h-full w-full" />
      <span className="absolute text-[1.35rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
        {normalizedScore}
      </span>
    </div>
  );
};

export default ScoreRing;

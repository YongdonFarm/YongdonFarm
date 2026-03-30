import { useState, type KeyboardEvent } from 'react';
import CreditInfoIcon from '@/assets/icons/credit-info.svg?react';
import CreditInfoModal from '@/components/common/CreditInfoModal.tsx';
import BaseCard from '@/components/common/BaseCard.tsx';
import ScoreRing from '@/components/common/ScoreRing.tsx';

interface CreditCardProps {
  title?: string;
  score: number;
  rankLabel?: string;
  onClick?: () => void;
}

export const getCreditRankLabel = (score: number) => {
  if (score < 200) return '가뭄농부';
  if (score < 400) return '노력농부';
  if (score < 700) return '성실농부';
  if (score < 900) return '풍년농부';
  return '황금 대지주';
};

const CreditCard = ({
  title = '신용 점수 등급',
  score,
  rankLabel,
  onClick,
}: CreditCardProps) => {
  const normalizedScore = Math.max(0, Math.min(score, 1000));
  const currentRankLabel = rankLabel ?? getCreditRankLabel(normalizedScore);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <>
      <div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className={onClick ? 'cursor-pointer outline-none' : undefined}
      >
        <BaseCard
          className={[
            'flex items-center gap-4 px-4 py-4',
            onClick ? 'transition hover:-translate-y-0.5 hover:shadow-[0_20px_32px_rgba(121,93,36,0.12)]' : '',
          ].join(' ')}
        >
          <ScoreRing score={normalizedScore} />

          <div className="flex flex-1 flex-col self-stretch">
            <div className="flex items-start justify-between gap-3">
              <p className="text-[0.82rem] font-semibold text-[var(--yd-text-soft)]">{title}</p>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setIsInfoModalOpen(true);
                }}
                className="flex items-center gap-1 rounded-full px-1 py-1 text-[0.74rem] font-black tracking-[-0.03em] text-[var(--yd-text)] transition hover:bg-[#f3ead5]"
                aria-label="농부의 평판 안내 보기"
              >
                <span>농부의 평판</span>
                <CreditInfoIcon className="h-4 w-4 shrink-0" />
              </button>
            </div>

            <div className="mt-2">
              <h3 className="text-[1.28rem] font-black text-[var(--yd-text)]">{currentRankLabel}</h3>
            </div>
          </div>
        </BaseCard>
      </div>

      <CreditInfoModal open={isInfoModalOpen} onClose={() => setIsInfoModalOpen(false)} />
    </>
  );
};

export default CreditCard;

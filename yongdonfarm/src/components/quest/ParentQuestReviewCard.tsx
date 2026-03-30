interface ParentQuestReviewCardProps {
  title: string;
  reward: string;
  completedDate?: string;
  showCompletedDate?: boolean;
  onReviewClick?: () => void;
}

const ParentQuestReviewCard = ({
  title,
  reward,
  completedDate,
  showCompletedDate = true,
  onReviewClick,
}: ParentQuestReviewCardProps) => {
  return (
    <article className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h3>
          <p className="mt-1 text-[1.35rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            {reward} 원 보상
          </p>
        </div>

        {showCompletedDate ? (
          <p className="pt-1 text-right text-[0.82rem] font-semibold text-[var(--yd-text-soft)]">
            완료 일시 - {completedDate}
          </p>
        ) : null}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onReviewClick}
          className="rounded-[14px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-7 py-2.5 text-sm font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.22)]"
        >
          리뷰 하기
        </button>
      </div>
    </article>
  );
};

export default ParentQuestReviewCard;

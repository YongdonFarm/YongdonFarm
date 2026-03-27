interface ParentQuestReviewCardProps {
  title: string;
  reward: string;
  completedDate: string;
  onReviewClick?: () => void;
}

const ParentQuestReviewCard = ({
  title,
  reward,
  completedDate,
  onReviewClick,
}: ParentQuestReviewCardProps) => {
  return (
    <article className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h3>
          <p className="mt-1 text-[1.35rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            {reward} 지급 대기중
          </p>
        </div>

        <p className="pt-1 text-right text-[0.82rem] font-semibold text-[var(--yd-text-soft)]">
          완료 일자 - {completedDate}
        </p>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={onReviewClick}
          className="rounded-[14px] bg-[var(--yd-accent)] px-7 py-2.5 text-sm font-black text-[var(--yd-text)] shadow-[0_10px_18px_rgba(239,194,70,0.28)]"
        >
          리뷰 작성
        </button>
      </div>
    </article>
  );
};

export default ParentQuestReviewCard;

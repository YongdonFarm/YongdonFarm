interface ParentQuestMissionCardProps {
  title: string;
  description: string;
  reward: string;
  onPublishClick?: () => void;
  onEditClick?: () => void;
}

const ParentQuestMissionCard = ({
  title,
  description,
  reward,
  onPublishClick,
  onEditClick,
}: ParentQuestMissionCardProps) => {
  return (
    <article className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.12rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h3>
          <p className="mt-2 text-[0.9rem] font-semibold leading-6 text-[var(--yd-text-soft)]">
            {description}
          </p>
        </div>

        <button
          type="button"
          onClick={onPublishClick}
          className="shrink-0 rounded-[12px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-4 py-2 text-sm font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.22)]"
        >
          발행하기
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onEditClick}
          className="rounded-[12px] bg-[#efefef] px-5 py-2 text-sm font-bold text-[var(--yd-text)]"
        >
          수정
        </button>
        <p className="text-[0.92rem] font-black text-[var(--yd-text)]">일과 보상 - {reward}</p>
      </div>
    </article>
  );
};

export default ParentQuestMissionCard;

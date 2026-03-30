interface ParentQuestReportCardProps {
  title: string;
  subtitle: string;
  status?: string;
  reward: string;
  onDeleteClick?: () => void;
}

const ParentQuestReportCard = ({
  title,
  subtitle,
  status,
  reward,
  onDeleteClick,
}: ParentQuestReportCardProps) => {
  return (
    <article className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.12rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h3>
          <p className="mt-1 text-[0.92rem] font-semibold text-[var(--yd-text-soft)]">{subtitle}</p>
        </div>

        {status ? (
          <p className="text-[0.98rem] font-black text-[var(--yd-text)]">{status}</p>
        ) : (
          <button
            type="button"
            onClick={onDeleteClick}
            className="rounded-[12px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-5 py-2 text-[0.95rem] font-black text-[var(--yd-text)] shadow-[0_10px_20px_rgba(209,165,42,0.18)]"
          >
            삭제하기
          </button>
        )}
      </div>

      <p className="mt-5 text-right text-[0.92rem] font-black text-[var(--yd-text)]">
        일과 보상 - {reward}
      </p>
    </article>
  );
};

export default ParentQuestReportCard;

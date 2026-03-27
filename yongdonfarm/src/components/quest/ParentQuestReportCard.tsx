interface ParentQuestReportCardProps {
  title: string;
  semester: string;
  reward: string;
}

const ParentQuestReportCard = ({ title, semester, reward }: ParentQuestReportCardProps) => {
  return (
    <article className="rounded-[28px] border border-[rgba(63,44,28,0.16)] bg-white px-5 py-5 shadow-[0_14px_28px_rgba(121,90,32,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.12rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h3>
          <p className="mt-1 text-[0.92rem] font-semibold text-[var(--yd-text-soft)]">{semester}</p>
        </div>

        <button
          type="button"
          aria-label="리포트 삭제"
          className="text-xl font-black leading-none text-[#9d978d]"
        >
          ⌫
        </button>
      </div>

      <p className="mt-5 text-right text-[0.92rem] font-black text-[var(--yd-text)]">
        심부름 값 - {reward}
      </p>
    </article>
  );
};

export default ParentQuestReportCard;

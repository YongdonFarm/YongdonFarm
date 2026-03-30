interface ParentQuestTemplateCreateModalProps {
  open: boolean;
  content: string;
  reward: string;
  isSubmitting?: boolean;
  onContentChange: (value: string) => void;
  onRewardChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const ParentQuestTemplateCreateModal = ({
  open,
  content,
  reward,
  isSubmitting = false,
  onContentChange,
  onRewardChange,
  onClose,
  onSubmit,
}: ParentQuestTemplateCreateModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.62)] px-5">
      <button type="button" aria-label="닫기" className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[440px] rounded-[24px] bg-white px-6 py-7 shadow-[0_24px_48px_rgba(31,26,20,0.18)]">
        <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
          템플릿으로 일과 만들기
        </h2>

        <div className="mt-16 space-y-10">
          <label className="block space-y-3">
            <span className="text-[1rem] font-black text-[var(--yd-text)]">일과 설명</span>
            <input
              type="text"
              value={content}
              disabled={isSubmitting}
              onChange={(event) => onContentChange(event.target.value)}
              className="w-full rounded-[16px] border border-[rgba(31,26,20,0.9)] px-5 py-3 text-right text-[0.95rem] font-black text-[var(--yd-text)] outline-none disabled:bg-[#f5f5f5]"
            />
          </label>

          <label className="block space-y-3">
            <span className="text-[1rem] font-black text-[var(--yd-text)]">보상 금액</span>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                value={reward}
                disabled={isSubmitting}
                onChange={(event) => onRewardChange(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full rounded-[16px] border border-[rgba(31,26,20,0.9)] px-5 py-3 pr-14 text-right text-[0.95rem] font-black text-[var(--yd-text)] outline-none disabled:bg-[#f5f5f5]"
              />
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[1rem] font-black text-[#a6a19a]">
                원
              </span>
            </div>
          </label>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded-[12px] bg-[#dddddf] px-5 py-3 text-[0.95rem] font-black text-[var(--yd-text)] disabled:opacity-60"
          >
            취소
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onSubmit}
            className="rounded-[12px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-5 py-3 text-[0.95rem] font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.2)] disabled:opacity-60"
          >
            {isSubmitting ? '생성 중...' : '생성하기'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentQuestTemplateCreateModal;

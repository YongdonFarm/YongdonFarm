interface GranaryRewardSettingModalProps {
  open: boolean;
  title: string;
  reward: string;
  isEditingExistingReward: boolean;
  onRewardChange: (value: string) => void;
  onClose: () => void;
  onDelete: () => void;
  onSubmit: () => void;
}

const GranaryRewardSettingModal = ({
  open,
  title,
  reward,
  isEditingExistingReward,
  onRewardChange,
  onClose,
  onDelete,
  onSubmit,
}: GranaryRewardSettingModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(21,16,10,0.45)] px-5">
      <div className="w-full max-w-[380px] rounded-[24px] bg-white px-6 py-7 shadow-[0_24px_48px_rgba(35,25,12,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-[1.6rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="text-[1.6rem] font-black leading-none text-[var(--yd-text-soft)]"
          >
            ×
          </button>
        </div>

        <p className="mt-8 text-[1.05rem] font-black text-[var(--yd-text-soft)]">
          만기 달성시 어떤 보상을 주시겠어요?
        </p>

        <input
          type="text"
          value={reward}
          onChange={(event) => onRewardChange(event.target.value)}
          placeholder="예: 닌텐도 사주기"
          className="mt-5 w-full rounded-[16px] border-2 border-[rgba(63,44,28,0.8)] bg-white px-5 py-3 text-right text-[1.05rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[rgba(63,44,28,0.34)]"
        />

        <div className="mt-6 flex gap-3">
          {isEditingExistingReward ? (
            <button
              type="button"
              onClick={onDelete}
              className="flex-1 rounded-[10px] bg-[#d9d9d9] px-4 py-3 text-[1rem] font-black text-[var(--yd-text)]"
            >
              삭제
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-[10px] bg-[#d9d9d9] px-4 py-3 text-[1rem] font-black text-[var(--yd-text)]"
            >
              취소
            </button>
          )}

          <button
            type="button"
            onClick={onSubmit}
            disabled={!reward.trim()}
            className="flex-1 rounded-[10px] bg-[#ffe03a] px-4 py-3 text-[1rem] font-black text-[var(--yd-text)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            설정 완료
          </button>
        </div>
      </div>
    </div>
  );
};

export default GranaryRewardSettingModal;

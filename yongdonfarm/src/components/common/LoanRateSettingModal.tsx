interface LoanRateSettingModalProps {
  open: boolean;
  loanRate: string;
  isSubmitting?: boolean;
  onLoanRateChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const LoanRateSettingModal = ({
  open,
  loanRate,
  isSubmitting = false,
  onLoanRateChange,
  onClose,
  onSubmit,
}: LoanRateSettingModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.46)] px-6">
      <button
        type="button"
        aria-label="모달 닫기"
        className="absolute inset-0"
        onClick={() => {
          if (isSubmitting) {
            return;
          }

          onClose();
        }}
      />

      <div className="relative z-10 w-full max-w-[420px] rounded-[28px] bg-white px-5 py-6 shadow-[0_22px_44px_rgba(31,26,20,0.24)]">
        <p className="text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
          이자 금리 설정하기
        </p>

        <div className="mt-5 rounded-[18px] border-2 border-[rgba(63,44,28,0.88)] bg-white px-5 py-4">
          <div className="flex items-center justify-end gap-3">
            <span className="text-[1.1rem] font-black text-[#8a8a8a]">연</span>
            <input
              type="text"
              inputMode="numeric"
              value={loanRate}
              disabled={isSubmitting}
              onChange={(event) => onLoanRateChange(event.target.value)}
              className="w-16 border-none bg-transparent text-right text-[1.8rem] font-black text-[var(--yd-text)] outline-none"
            />
            <span className="text-[1.5rem] font-black text-[var(--yd-text)]">%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={!loanRate || isSubmitting}
          className={[
            'mt-5 w-full rounded-[10px] px-5 py-4 text-base font-black',
            !loanRate || isSubmitting
              ? 'cursor-not-allowed bg-[#eadf9d] text-[#8e7d45]'
              : 'bg-[#ffe03a] text-[var(--yd-text)]',
          ].join(' ')}
        >
          {isSubmitting ? '설정 중' : '설정 완료'}
        </button>
      </div>
    </div>
  );
};

export default LoanRateSettingModal;

import { useMemo, useState } from 'react';
import PrimaryButton from '@/components/common/PrimaryButton';
import { applyLoanApplication } from '@/api/loanApplication';
import { calculateMonthlyInterest, formatCurrency } from '@/constants/bankProducts';
import LoanCompleteModal from '@/components/bank-products/LoanCompleteModal';
import LoanSignatureModal from '@/components/bank-products/LoanSignatureModal';

interface LoanApplicationSectionProps {
  loanRate: number;
  onApplyComplete?: () => void;
}

const LoanApplicationSection = ({ loanRate, onApplyComplete }: LoanApplicationSectionProps) => {
  const [loanName, setLoanName] = useState('');
  const [loanAmountInput, setLoanAmountInput] = useState('');
  const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [isSubmittingLoan, setIsSubmittingLoan] = useState(false);
  const [isLoanCompleteModalOpen, setIsLoanCompleteModalOpen] = useState(false);

  const loanAmount = Number(loanAmountInput || 0);
  const isLoanFormValid = loanName.trim().length > 0 && loanAmount > 0;
  const monthlyInterest = useMemo(
    () => calculateMonthlyInterest(loanAmount, loanRate / 100),
    [loanAmount, loanRate]
  );

  const resetLoanFlow = () => {
    setLoanName('');
    setLoanAmountInput('');
    setSignatureDataUrl(null);
    setIsSignatureModalOpen(false);
    setIsSubmittingLoan(false);
  };

  const handleLoanAmountChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '');
    setLoanAmountInput(digitsOnly);
    setSignatureDataUrl(null);
  };

  const handleLoanNameChange = (value: string) => {
    setLoanName(value);
    setSignatureDataUrl(null);
  };

  const handleSignatureConfirm = (nextSignatureDataUrl: string) => {
    setSignatureDataUrl(nextSignatureDataUrl);
    setIsSignatureModalOpen(false);
  };

  const handleLoanSubmit = async () => {
    if (!signatureDataUrl || isSubmittingLoan) return;

    setIsSubmittingLoan(true);

    try {
      await applyLoanApplication({
        loanName: loanName.trim(),
        amount: loanAmount,
        signatureImageUrl: signatureDataUrl,
      });

      setIsLoanCompleteModalOpen(true);
      onApplyComplete?.();
    } finally {
      setIsSubmittingLoan(false);
    }
  };

  const handleLoanCompleteConfirm = () => {
    setIsLoanCompleteModalOpen(false);
    resetLoanFlow();
  };

  return (
    <>
      {signatureDataUrl ? (
        <article className="rounded-[26px] border border-[rgba(63,44,28,0.22)] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(121,93,36,0.04)]">
          <div className="space-y-5">
            <div className="space-y-1">
              <p className="text-[1.05rem] font-black text-[var(--yd-text)]">[미리내 씨앗 서약서]</p>
            </div>

            <p className="text-[0.98rem] leading-8 text-[var(--yd-text)]">
              본 농부는 마을 이장님으로부터 [{formatCurrency(loanAmount)}]의 씨앗을 빌리며, 더하여
              매월 이자 [{formatCurrency(monthlyInterest)}]를 기한 내에 성실히 갚을 것을 약속합니다.
              대출의 이름은 [{loanName}]이며, 약속을 어길 시 농부 평판에 가뭄이 찾아올 수 있음을
              확인했습니다.
            </p>

            <div className="flex items-start gap-3">
              <p className="pt-2 text-[1rem] font-black text-[var(--yd-text)]">서명:</p>
              <div className="flex-1 rounded-[12px] border border-[rgba(63,44,28,0.24)] bg-white px-4 py-4">
                <img
                  src={signatureDataUrl}
                  alt="대출 서명"
                  className="mx-auto h-28 w-auto object-contain"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSignatureDataUrl(null)}
                className="flex-1 rounded-[12px] border border-[var(--yd-border)] px-4 py-3 text-[0.95rem] font-black text-[var(--yd-text-soft)]"
              >
                다시 작성
              </button>
              <PrimaryButton
                type="button"
                className="flex-1 rounded-[12px] py-3.5 text-[1rem] shadow-none"
                disabled={isSubmittingLoan}
                onClick={handleLoanSubmit}
              >
                {isSubmittingLoan ? '신청 중...' : '신청하기'}
              </PrimaryButton>
            </div>
          </div>
        </article>
      ) : (
        <article className="rounded-[24px] border-2 border-[rgba(63,44,28,0.78)] bg-white px-4 py-4">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[1rem] font-black text-[var(--yd-text-soft)]">현재 대출 이자</p>
              <p className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">{`연 ${loanRate}%`}</p>
            </div>

            <label className="block">
              <span className="text-[0.95rem] font-black text-[var(--yd-text-soft)]">
                대출의 이름을 입력해주세요
              </span>
              <input
                type="text"
                value={loanName}
                onChange={(event) => handleLoanNameChange(event.target.value)}
                placeholder="용돈 부족함"
                className="mt-3 w-full border-b-2 border-[rgba(63,44,28,0.58)] bg-transparent pb-2 text-right text-[1rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[rgba(63,44,28,0.34)]"
              />
            </label>

            <label className="block">
              <span className="text-[0.95rem] font-black text-[var(--yd-text-soft)]">
                얼마를 대출하시겠어요?
              </span>
              <div className="mt-3 flex items-center justify-end gap-1 border-b-2 border-[rgba(63,44,28,0.58)] pb-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={loanAmountInput ? Number(loanAmountInput).toLocaleString('ko-KR') : ''}
                  onChange={(event) => handleLoanAmountChange(event.target.value)}
                  placeholder="150,000"
                  className="w-full bg-transparent text-right text-[1rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[rgba(63,44,28,0.34)]"
                />
                <span className="text-[1rem] font-black text-[var(--yd-text)]">원</span>
              </div>
            </label>

            <PrimaryButton
              type="button"
              className="rounded-[12px] py-3.5 text-[1rem] shadow-none"
              disabled={!isLoanFormValid}
              onClick={() => setIsSignatureModalOpen(true)}
            >
              서명하기
            </PrimaryButton>
          </div>
        </article>
      )}

      <LoanSignatureModal
        open={isSignatureModalOpen}
        onClose={() => setIsSignatureModalOpen(false)}
        onConfirm={handleSignatureConfirm}
      />

      <LoanCompleteModal
        open={isLoanCompleteModalOpen}
        loanName={loanName}
        loanAmount={loanAmount}
        onConfirm={handleLoanCompleteConfirm}
      />
    </>
  );
};

export default LoanApplicationSection;

import { useMemo, useState } from 'react';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import LoanCompleteModal from '@/components/bank-products/LoanCompleteModal.tsx';
import LoanSignatureModal from '@/components/bank-products/LoanSignatureModal.tsx';
import { uploadPngFile } from '@/api/imageUpload.ts';
import { applyLoanApplication } from '@/api/loanApplication.ts';
import { calculateMonthlyInterest, formatCurrency } from '@/constants/bankProducts.ts';

interface LoanApplicationSectionProps {
  loanRate: number;
  onApplyComplete?: () => void;
}

const dataUrlToPngBlob = async (dataUrl: string) => {
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  return new Blob([blob], { type: 'image/png' });
};

const LoanApplicationSection = ({ loanRate, onApplyComplete }: LoanApplicationSectionProps) => {
  const [loanName, setLoanName] = useState('');
  const [loanAmountInput, setLoanAmountInput] = useState('');
  const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [isSubmittingLoan, setIsSubmittingLoan] = useState(false);
  const [isLoanCompleteModalOpen, setIsLoanCompleteModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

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
    setErrorMessage('');
  };

  const handleLoanAmountChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '');
    setLoanAmountInput(digitsOnly);
    setSignatureDataUrl(null);
    setErrorMessage('');
  };

  const handleLoanNameChange = (value: string) => {
    setLoanName(value);
    setSignatureDataUrl(null);
    setErrorMessage('');
  };

  const handleSignatureConfirm = (nextSignatureDataUrl: string) => {
    setSignatureDataUrl(nextSignatureDataUrl);
    setIsSignatureModalOpen(false);
  };

  const handleLoanSubmit = async () => {
    if (!signatureDataUrl || isSubmittingLoan) return;

    try {
      setIsSubmittingLoan(true);
      setErrorMessage('');

      const signatureBlob = await dataUrlToPngBlob(signatureDataUrl);
      const uploadResult = await uploadPngFile(signatureBlob);

      await applyLoanApplication({
        name: loanName.trim(),
        principalAmount: loanAmount,
        signImageUrl: uploadResult.publicUrl,
      });

      setIsLoanCompleteModalOpen(true);
      onApplyComplete?.();
    } catch {
      setErrorMessage('대출 신청을 완료하지 못했어요. 잠시 후 다시 시도해 주세요.');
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
        <article className="rounded-[26px] border border-[rgba(223,191,105,0.5)] bg-[linear-gradient(180deg,rgba(255,255,255,0.99)_0%,rgba(255,243,198,0.96)_100%)] px-5 py-5 shadow-[0_16px_28px_rgba(170,130,39,0.1)]">
          <div className="space-y-5">
            <div className="space-y-1">
              <p className="text-[1.05rem] font-black text-[var(--yd-text)]">
                [미리내 씨앗 대출 서약서]
              </p>
            </div>

            <p className="text-[0.98rem] leading-8 text-[var(--yd-text)]">
              본인은 대출 목적을 <strong>[{loanName}]</strong>으로 정하고,{' '}
              <strong>[{formatCurrency(loanAmount)}]</strong>을 대출 신청합니다. 총 연이자는{' '}
              <strong>[{formatCurrency(monthlyInterest)}]</strong>이며, 약속한 목적 외 사용을 하지
              않겠습니다.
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

            {errorMessage ? (
              <p className="text-sm font-semibold text-[#d55442]">{errorMessage}</p>
            ) : null}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSignatureDataUrl(null)}
                className="flex-1 rounded-[12px] border border-[var(--yd-border)] px-4 py-3 text-[0.95rem] font-black text-[var(--yd-text-soft)]"
              >
                다시 서명
              </button>
              <PrimaryButton
                type="button"
                className="flex-1 rounded-[12px] py-3.5 text-[1rem] shadow-none"
                disabled={isSubmittingLoan}
                onClick={handleLoanSubmit}
              >
                {isSubmittingLoan ? '신청 중...' : '서명하기'}
              </PrimaryButton>
            </div>
          </div>
        </article>
      ) : (
        <article className="rounded-[24px] border border-[rgba(223,191,105,0.58)] bg-white px-4 py-4 shadow-[0_18px_30px_rgba(170,130,39,0.12)]">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[1rem] font-black text-[var(--yd-text-soft)]">현재 대출 금리</p>
              <p className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">{`연 ${loanRate}%`}</p>
            </div>

            <label className="block">
              <span className="text-[0.95rem] font-black text-[var(--yd-text-soft)]">
                대출 이름을 입력해 주세요
              </span>
              <input
                type="text"
                value={loanName}
                onChange={(event) => handleLoanNameChange(event.target.value)}
                placeholder="예: 자전거 구입"
                className="mt-3 w-full border-b-2 border-[rgba(63,44,28,0.58)] bg-transparent pb-2 text-right text-[1rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[rgba(63,44,28,0.34)]"
              />
            </label>

            <label className="block">
              <span className="text-[0.95rem] font-black text-[var(--yd-text-soft)]">
                얼마를 대출할까요?
              </span>
              <div className="mt-3 flex items-center justify-end gap-1 border-b-2 border-[rgba(63,44,28,0.58)] pb-2">
                <input
                  type="text"
                  inputMode="numeric"
                  value={loanAmountInput ? Number(loanAmountInput).toLocaleString('ko-KR') : ''}
                  onChange={(event) => handleLoanAmountChange(event.target.value)}
                  placeholder="20,000"
                  className="w-full bg-transparent text-right text-[1rem] font-black text-[var(--yd-text)] outline-none placeholder:text-[rgba(63,44,28,0.34)]"
                />
                <span className="text-[1rem] font-black text-[var(--yd-text)]">원</span>
              </div>
            </label>

            {errorMessage ? (
              <p className="text-sm font-semibold text-[#d55442]">{errorMessage}</p>
            ) : null}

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

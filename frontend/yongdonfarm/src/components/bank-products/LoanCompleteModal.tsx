import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';
import { formatCurrency } from '@/constants/bankProducts.ts';

interface LoanCompleteModalProps {
  open: boolean;
  loanName: string;
  loanAmount: number;
  onConfirm: () => void;
}

const LoanCompleteModal = ({ open, loanName, loanAmount, onConfirm }: LoanCompleteModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.36)] px-6">
      <div className="w-full max-w-[360px] rounded-[28px] bg-white px-6 py-6 shadow-[0_22px_44px_rgba(31,26,20,0.24)]">
        <div className="flex items-end gap-4">
          <img src={scarecrowNormalIcon} alt="" className="h-20 w-20 shrink-0 object-contain" />

          <p className="whitespace-pre-line text-[1rem] font-black leading-[1.45] tracking-[-0.03em] text-[var(--yd-text)]">
            {`${loanName} 대출 신청이 완료되었어요.\n${formatCurrency(loanAmount)}이 심사 후 반영될 예정이에요.`}
          </p>
        </div>

        <div className="mt-6">
          <PrimaryButton type="button" className="px-4 py-3 text-[0.95rem]" onClick={onConfirm}>
            확인
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default LoanCompleteModal;

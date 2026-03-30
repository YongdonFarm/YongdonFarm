import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';

interface ProductTerminationModalProps {
  productName: string;
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
  errorMessage?: string;
}

const ProductTerminationModal = ({
  productName,
  open,
  onCancel,
  onConfirm,
  isSubmitting = false,
  errorMessage = '',
}: ProductTerminationModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.36)] px-6">
      <div className="w-full max-w-[360px] rounded-[28px] bg-white px-6 py-6 shadow-[0_22px_44px_rgba(31,26,20,0.24)]">
        <div className="flex items-end gap-4">
          <img src={scarecrowNormalIcon} alt="" className="h-20 w-20 shrink-0 object-contain" />

          <div className="space-y-2">
            <p className="whitespace-pre-line text-[1rem] font-black leading-[1.45] tracking-[-0.03em] text-[var(--yd-text)]">
              {`${productName}을(를) 해지하시겠어요?\n해지 후에는 다시 되돌릴 수 없어요.`}
            </p>
            <p className="text-[0.92rem] font-black leading-[1.5] tracking-[-0.02em] text-[#d14b4b]">
              농부의 평판이 30점 떨어져요.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-[20px] bg-[#d8d8d8] px-4 py-3 text-[0.95rem] font-black text-[var(--yd-text)] transition hover:bg-[#cfcfcf] disabled:cursor-not-allowed disabled:opacity-60"
          >
            취소하기
          </button>

          <PrimaryButton
            type="button"
            className="px-4 py-3 text-[0.95rem]"
            onClick={onConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? '해지 중...' : '해지하기'}
          </PrimaryButton>
        </div>

        {errorMessage ? (
          <p className="mt-4 text-center text-sm font-bold text-[#d14b4b]">{errorMessage}</p>
        ) : null}
      </div>
    </div>
  );
};

export default ProductTerminationModal;

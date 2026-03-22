import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import PrimaryButton from '@/components/common/PrimaryButton';

interface ProductTerminationModalProps {
  productName: string;
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const ProductTerminationModal = ({
  productName,
  open,
  onCancel,
  onConfirm,
}: ProductTerminationModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.36)] px-6">
      <div className="w-full max-w-[360px] rounded-[28px] bg-white px-6 py-6 shadow-[0_22px_44px_rgba(31,26,20,0.24)]">
        <div className="flex items-end gap-4">
          <img src={scarecrowNormalIcon} alt="" className="h-20 w-20 shrink-0 object-contain" />

          <p className="whitespace-pre-line text-[1rem] font-black leading-[1.45] tracking-[-0.03em] text-[var(--yd-text)]">
            {`"농부님! 이번에 ${productName}을 중도 해지하시면 농부 평판이 30점 내려가요...그래도 해지하시겠어요?"`}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-[20px] bg-[#d8d8d8] px-4 py-3 text-[0.95rem] font-black text-[var(--yd-text)] transition hover:bg-[#cfcfcf]"
          >
            취소하기
          </button>

          <PrimaryButton type="button" className="px-4 py-3 text-[0.95rem]" onClick={onConfirm}>
            해지하기
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default ProductTerminationModal;

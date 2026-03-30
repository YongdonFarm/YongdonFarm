import { createPortal } from 'react-dom';
import CreditStage1Icon from '@/assets/icons/credit-1.svg?react';
import CreditStage2Icon from '@/assets/icons/credit-2.svg?react';
import CreditStage3Icon from '@/assets/icons/credit-3.svg?react';
import CreditStage4Icon from '@/assets/icons/credit-4.svg?react';
import CreditStage5Icon from '@/assets/icons/credit-5.svg?react';

interface CreditInfoModalProps {
  open: boolean;
  onClose: () => void;
}

const creditStages = [
  { label: '가뭄농부', range: '0~200점', Icon: CreditStage1Icon },
  { label: '노력농부', range: '201~400점', Icon: CreditStage2Icon },
  { label: '성실농부', range: '401~700점', Icon: CreditStage3Icon },
  { label: '풍년농부', range: '701~900점', Icon: CreditStage4Icon },
  { label: '황금 대지주', range: '901~1000점', Icon: CreditStage5Icon },
] as const;

const CreditInfoModal = ({ open, onClose }: CreditInfoModalProps) => {
  if (!open) {
    return null;
  }

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.36)] px-6">
      <div className="w-full max-w-[360px] rounded-[28px] bg-white px-6 py-6 shadow-[0_22px_44px_rgba(31,26,20,0.24)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
              농부의 평판 안내
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--yd-text-soft)]">
              신용점수에 따라 농부 등급이 달라져요.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-[#f5efe0] text-[1.2rem] font-bold leading-none text-[var(--yd-text)] transition hover:bg-[#ede2c7]"
            aria-label="평판 안내 닫기"
          >
            ×
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {creditStages.map(({ label, range, Icon }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-[22px] border border-[var(--yd-border)] bg-[#fffaf0] px-4 py-3"
            >
              <Icon className="h-14 w-14 shrink-0" />
              <div>
                <p className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{label}</p>
                <p className="mt-1 text-sm font-semibold text-[var(--yd-text-soft)]">{range}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default CreditInfoModal;

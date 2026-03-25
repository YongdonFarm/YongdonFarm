import { useEffect, useRef, useState } from 'react';
import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import PrimaryButton from '@/components/common/PrimaryButton';
import {
  createDepositAccount,
  createSavingAccount,
  parseBankProductRouteId,
} from '@/api/bankProducts';
import { uploadPngFile } from '@/api/imageUpload';
import { getBankProductById } from '@/constants/bankProductDetails';

interface ChildBankProductSignupPageProps {
  open: boolean;
  productId: string;
  onClose: () => void;
  onConfirm?: () => void;
}

interface ConfirmModalProps {
  open: boolean;
  message: string;
  isSubmitting: boolean;
  errorMessage: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmModal = ({
  open,
  message,
  isSubmitting,
  errorMessage,
  onCancel,
  onConfirm,
}: ConfirmModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[rgba(31,26,20,0.26)] px-4 pb-6">
      <div className="w-full max-w-[360px] rounded-[24px] bg-white px-5 py-5 shadow-[0_20px_48px_rgba(0,0,0,0.22)]">
        <div className="flex items-center gap-3">
          <img src={scarecrowNormalIcon} alt="" className="h-16 w-16 object-contain" />
          <p className="whitespace-pre-line text-[1rem] font-black leading-[1.55] tracking-[-0.03em] text-[var(--yd-text)]">
            {message}
          </p>
        </div>

        {errorMessage ? (
          <p className="mt-4 text-sm font-semibold text-[#d55442]">{errorMessage}</p>
        ) : null}

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-[12px] bg-[#e9e9e9] px-4 py-3 text-[1rem] font-black text-[var(--yd-text)]"
          >
            취소하기
          </button>
          <PrimaryButton
            type="button"
            className="rounded-[12px] py-3 text-[1rem] shadow-none"
            disabled={isSubmitting}
            onClick={onConfirm}
          >
            {isSubmitting ? '가입 중...' : '가입하기'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

const dataUrlToPngBlob = async (dataUrl: string) => {
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  return new Blob([blob], { type: 'image/png' });
};

const ChildBankProductSignupPage = ({
  open,
  productId,
  onClose,
  onConfirm,
}: ChildBankProductSignupPageProps) => {
  const product = getBankProductById(productId);
  const routeMeta = parseBankProductRouteId(productId);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [amount, setAmount] = useState(product?.initialAmountPlaceholder ?? '10000');
  const [hasSignature, setHasSignature] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!open) return;
    setAmount(product?.initialAmountPlaceholder ?? '10000');
    setHasSignature(false);
    setIsConfirmModalOpen(false);
    setIsSubmitting(false);
    setErrorMessage('');
  }, [open, product?.initialAmountPlaceholder]);

  useEffect(() => {
    if (!open) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ratio = window.devicePixelRatio || 1;
    const width = 320;
    const height = 220;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.scale(ratio, ratio);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = 3;
    context.strokeStyle = '#3f2c1c';
    context.clearRect(0, 0, width, height);
  }, [open]);

  if (!open || !product || !routeMeta) return null;

  const getPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const context = canvasRef.current?.getContext('2d');
    const point = getPoint(event);

    if (!context || !point) return;

    isDrawingRef.current = true;
    context.beginPath();
    context.moveTo(point.x, point.y);
    setHasSignature(true);
    setErrorMessage('');
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;

    const context = canvasRef.current?.getContext('2d');
    const point = getPoint(event);

    if (!context || !point) return;

    context.lineTo(point.x, point.y);
    context.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleClearSignature = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleConfirmSignup = async () => {
    const canvas = canvasRef.current;
    const initialAmount = Number(amount);

    if (!canvas || !hasSignature || initialAmount <= 0 || isSubmitting) {
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');

      const signatureBlob = await dataUrlToPngBlob(canvas.toDataURL('image/png'));
      const uploadResult = await uploadPngFile(signatureBlob);

      if (routeMeta.category === 'deposit') {
        await createDepositAccount({
          productId: routeMeta.productId,
          initialAmount,
          signImageUrl: uploadResult.publicUrl,
        });
      } else {
        await createSavingAccount({
          productId: routeMeta.productId,
          initialAmount,
          signImageUrl: uploadResult.publicUrl,
        });
      }

      setIsConfirmModalOpen(false);
      onClose();
      onConfirm?.();
    } catch {
      setErrorMessage('가입을 완료하지 못했어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-[rgba(31,26,20,0.38)] px-4 py-6">
        <div className="mx-auto flex h-full max-w-[360px] flex-col rounded-[28px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between px-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
            >
              <span className="text-3xl leading-none text-[var(--yd-text)]">{'<'}</span>
            </button>
            <div className="w-10" />
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-5">
            <section>
              <h1 className="text-[1.6rem] font-black leading-[1.3] tracking-[-0.05em] text-[var(--yd-text)]">
                {product.initialAmountLabel}
                <br />
                얼마를 넣을까요?
              </h1>
              <p className="mt-1 text-[1rem] font-bold text-[rgba(63,44,28,0.45)]">
                {product.availableBalanceText}
              </p>

              <label className="mt-8 block">
                <input
                  type="text"
                  inputMode="numeric"
                  value={amount ? Number(amount).toLocaleString('ko-KR') : ''}
                  onChange={(event) => {
                    setAmount(event.target.value.replace(/\D/g, ''));
                    setErrorMessage('');
                  }}
                  className="w-full border-b-2 border-[rgba(63,44,28,0.68)] bg-transparent pb-3 text-[1.5rem] font-black text-[var(--yd-text)] outline-none"
                />
              </label>
            </section>

            <section className="mt-10">
              <div className="flex items-center justify-between">
                <h2 className="text-[1.35rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                  서명 입력
                </h2>
                {hasSignature ? (
                  <button
                    type="button"
                    onClick={handleClearSignature}
                    className="text-[0.95rem] font-black text-[var(--yd-text-soft)]"
                  >
                    다시 그리기
                  </button>
                ) : null}
              </div>

              <div className="relative mt-3 overflow-hidden rounded-[2px] border border-[rgba(63,44,28,0.48)] bg-white">
                {!hasSignature ? (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="relative h-20 w-20 opacity-70">
                      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--yd-text)]" />
                      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[var(--yd-text)]" />
                    </div>
                  </div>
                ) : null}

                <canvas
                  ref={canvasRef}
                  className="relative z-10 block w-full touch-none"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                />
              </div>
            </section>

            {errorMessage ? (
              <p className="mt-4 text-sm font-semibold text-[#d55442]">{errorMessage}</p>
            ) : null}

            <PrimaryButton
              type="button"
              className="mt-8 rounded-[12px] py-4 text-[1.15rem] shadow-none"
              disabled={Number(amount) <= 0 || !hasSignature}
              onClick={() => setIsConfirmModalOpen(true)}
            >
              가입하기
            </PrimaryButton>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={isConfirmModalOpen}
        message={product.confirmationMessage}
        isSubmitting={isSubmitting}
        errorMessage={errorMessage}
        onCancel={() => {
          if (isSubmitting) return;
          setIsConfirmModalOpen(false);
          setErrorMessage('');
        }}
        onConfirm={() => {
          void handleConfirmSignup();
        }}
      />
    </>
  );
};

export default ChildBankProductSignupPage;

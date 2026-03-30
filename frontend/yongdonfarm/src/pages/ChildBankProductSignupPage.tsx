import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import {
  createDepositAccount,
  createSavingAccount,
  parseBankProductRouteId,
} from '@/api/bankProducts.ts';
import { uploadPngFile } from '@/api/imageUpload.ts';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';

interface ChildBankProductSignupPageProps {
  open: boolean;
  productId: string;
  productName: string;
  defaultAmount?: number;
  minAmount?: number;
  maxAmount?: number;
  onClose: () => void;
  onConfirm?: () => void;
}

interface ConfirmModalProps {
  open: boolean;
  message: string;
  isSubmitting: boolean;
  errorMessage: string;
  confirmLabel?: string;
  hideCancel?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmModal = ({
  open,
  message,
  isSubmitting,
  errorMessage,
  confirmLabel = '가입하기',
  hideCancel = false,
  onCancel,
  onConfirm,
}: ConfirmModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(31,26,20,0.26)] px-6 py-6">
      <div className="w-full max-w-[292px] rounded-[20px] bg-white px-4 py-4 shadow-[0_16px_38px_rgba(0,0,0,0.18)]">
        <div className="flex items-center gap-2.5">
          <img src={scarecrowNormalIcon} alt="" className="h-12 w-12 object-contain" />
          <p className="whitespace-pre-line text-[0.9rem] font-black leading-[1.45] tracking-[-0.03em] text-[var(--yd-text)]">
            {message}
          </p>
        </div>

        {errorMessage ? (
          <p className="mt-3 text-[0.78rem] font-semibold text-[#d55442]">{errorMessage}</p>
        ) : null}

        <div className={`mt-4 grid gap-2.5 ${hideCancel ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {!hideCancel ? (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="rounded-[20px] bg-[#e9e9e9] py-3 text-[0.9rem] font-black text-[var(--yd-text)]"
            >
              취소하기
            </button>
          ) : null}
          <PrimaryButton
            type="button"
            className="rounded-[14px] py-3 text-[0.9rem] shadow-none"
            disabled={isSubmitting}
            onClick={onConfirm}
          >
            {isSubmitting ? '가입 중...' : confirmLabel}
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
  productName,
  defaultAmount = 10000,
  minAmount = 0,
  maxAmount = Number.MAX_SAFE_INTEGER,
  onClose,
  onConfirm,
}: ChildBankProductSignupPageProps) => {
  const routeMeta = parseBankProductRouteId(productId);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [amount, setAmount] = useState(() => String(defaultAmount));
  const [hasSignature, setHasSignature] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const numericAmount = Number(amount);
  const amountRangeError =
    amount && (numericAmount < minAmount || numericAmount > maxAmount)
      ? `${minAmount.toLocaleString('ko-KR')}원부터 ${maxAmount.toLocaleString('ko-KR')}원 사이로 입력해 주세요.`
      : '';

  useEffect(() => {
    if (!open) return;
    setAmount(String(defaultAmount));
    setHasSignature(false);
    setIsConfirmModalOpen(false);
    setIsCompleted(false);
    setIsSubmitting(false);
    setErrorMessage('');
  }, [defaultAmount, open]);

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

  if (!open || !routeMeta) return null;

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

    if (
      !canvas ||
      !hasSignature ||
      initialAmount <= 0 ||
      initialAmount < minAmount ||
      initialAmount > maxAmount ||
      isSubmitting
    ) {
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

      setErrorMessage('');
      setIsCompleted(true);
    } catch {
      setErrorMessage('가입 처리 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalContent = (
    <>
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(31,26,20,0.38)] px-4 py-6">
        <button
          type="button"
          aria-label="닫기"
          className="absolute inset-0"
          onClick={onClose}
        />

        <div className="relative z-10 w-full max-w-[360px] rounded-[28px] bg-white px-4 pb-5 pt-5 shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
          <section>
            <h1 className="text-[1.5rem] font-black leading-[1.3] tracking-[-0.05em] text-[var(--yd-text)]">
              {productName} 가입 금액을
              <br />
              입력해 주세요
            </h1>
            <p className="mt-1 text-[0.95rem] font-bold text-[rgba(63,44,28,0.45)]">
              원하는 가입 금액을 적고 아래에 서명해 주세요
            </p>

            <label className="mt-7 block">
              <input
                type="text"
                inputMode="numeric"
                value={amount ? Number(amount).toLocaleString('ko-KR') : ''}
                onChange={(event) => {
                  setAmount(event.target.value.replace(/\D/g, ''));
                  setErrorMessage('');
                }}
                className="w-full border-b-2 border-[rgba(63,44,28,0.68)] bg-transparent pb-3 text-[1.4rem] font-black text-[var(--yd-text)] outline-none"
              />
              <span className="mt-2 block text-[0.88rem] font-bold text-[var(--yd-text-soft)]">
                가입 금액(원)
              </span>
            </label>
            {amountRangeError ? (
              <p className="mt-2 text-[0.84rem] font-semibold text-[#d55442]">{amountRangeError}</p>
            ) : null}
          </section>

          <section className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-[1.25rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                서명 입력
              </h2>
              {hasSignature ? (
                <button
                  type="button"
                  onClick={handleClearSignature}
                  className="text-[0.88rem] font-black text-[var(--yd-text-soft)]"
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
            className="mt-7 rounded-[12px] py-3.5 text-[1.05rem] shadow-none"
            disabled={numericAmount <= 0 || Boolean(amountRangeError) || !hasSignature}
            onClick={() => setIsConfirmModalOpen(true)}
          >
            가입하기
          </PrimaryButton>
        </div>
      </div>

      <ConfirmModal
        open={isConfirmModalOpen}
        message={
          isCompleted
            ? `${productName} 가입이 완료되었어요.\n나의 곳간에서 바로 확인해 보세요.`
            : `정말 ${productName}에 가입할까요?`
        }
        isSubmitting={isSubmitting}
        errorMessage={isCompleted ? '' : errorMessage}
        confirmLabel={isCompleted ? '나의 곳간 보기' : '가입하기'}
        hideCancel={isCompleted}
        onCancel={() => {
          if (isSubmitting) return;
          setIsConfirmModalOpen(false);
          setErrorMessage('');
        }}
        onConfirm={() => {
          if (isCompleted) {
            setIsConfirmModalOpen(false);
            onClose();
            onConfirm?.();
            return;
          }

          void handleConfirmSignup();
        }}
      />
    </>
  );

  return createPortal(modalContent, document.body);
};

export default ChildBankProductSignupPage;

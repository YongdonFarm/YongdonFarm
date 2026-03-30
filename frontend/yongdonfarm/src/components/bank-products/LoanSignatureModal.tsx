import { useEffect, useRef, useState } from 'react';
import PrimaryButton from '@/components/common/PrimaryButton.tsx';

interface LoanSignatureModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (signatureDataUrl: string) => void;
}

const LoanSignatureModal = ({ open, onClose, onConfirm }: LoanSignatureModalProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [hasStroke, setHasStroke] = useState(false);

  useEffect(() => {
    if (!open) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ratio = window.devicePixelRatio || 1;
    const width = 340;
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
    setHasStroke(false);
  }, [open]);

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
    setHasStroke(true);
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

  const handleClear = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    setHasStroke(false);
  };

  const handleConfirm = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasStroke) return;

    onConfirm(canvas.toDataURL('image/png'));
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(35,23,12,0.38)] px-4">
      <div className="w-full max-w-[390px] rounded-[22px] bg-white p-4 shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
        <div className="flex items-center justify-between">
          <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
            서명하기
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[0.82rem] font-black text-[var(--yd-text-soft)]"
          >
            닫기
          </button>
        </div>

        <div className="relative mt-3 overflow-hidden rounded-[16px] border border-[rgba(63,44,28,0.24)] bg-white">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-24 w-24 opacity-40">
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--yd-text)]" />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[var(--yd-text)]" />
            </div>
          </div>
          <canvas
            ref={canvasRef}
            className="relative z-10 block w-full touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          />
        </div>

        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={handleClear}
            className="text-[0.82rem] font-black text-[var(--yd-text-soft)]"
          >
            다시 쓰기
          </button>
        </div>

        <PrimaryButton
          type="button"
          className="mt-3 rounded-[10px] py-2.5 text-[0.92rem] shadow-none"
          disabled={!hasStroke}
          onClick={handleConfirm}
        >
          서명 완료
        </PrimaryButton>
      </div>
    </div>
  );
};

export default LoanSignatureModal;

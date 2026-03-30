import { useEffect, useState } from 'react';

interface ParentQuestReviewModalProps {
  open: boolean;
  title: string;
  reward: string;
  completedDate: string;
  images: string[];
  review: number;
  isSubmitting?: boolean;
  onReviewChange: (value: number) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const stars = [1, 2, 3, 4, 5];

const ParentQuestReviewModal = ({
  open,
  title,
  reward,
  completedDate,
  images,
  review,
  isSubmitting = false,
  onReviewChange,
  onClose,
  onSubmit,
}: ParentQuestReviewModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!open) {
      return;
    }

    setCurrentImageIndex(0);
  }, [open, images]);

  if (!open) {
    return null;
  }

  const hasMultipleImages = images.length > 1;
  const previewImage = images[currentImageIndex];

  const handlePrevImage = () => {
    setCurrentImageIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((current) => (current === images.length - 1 ? 0 : current + 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.46)] px-4 py-6">
      <button type="button" aria-label="닫기" className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[392px] rounded-[24px] bg-white px-6 py-6 shadow-[0_24px_48px_rgba(31,26,20,0.18)]">
        <h2 className="text-[1.5rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">리뷰 평가</h2>

        <div className="mt-6">
          <h3 className="text-[1.1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h3>
          <p className="mt-1 text-[1.35rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
            {reward} 보상 예정
          </p>
          <p className="mt-4 text-[0.82rem] font-semibold text-[var(--yd-text-soft)]">
            완료 일시 - {completedDate}
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-[18px] border border-[rgba(31,26,20,0.1)] bg-[#fffdf8] p-3">
          <div className="relative overflow-hidden rounded-[14px] border border-[rgba(31,26,20,0.08)] bg-[#fff7d8]">
            {previewImage ? (
              <img
                src={previewImage}
                alt={`${title} 리뷰 이미지 ${currentImageIndex + 1}`}
                className="h-[220px] w-full object-cover"
              />
            ) : (
              <div className="flex h-[220px] items-center justify-center text-sm font-semibold text-[var(--yd-text-soft)]">
                등록된 이미지가 없어요.
              </div>
            )}

            {hasMultipleImages ? (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="이전 이미지"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(31,26,20,0.62)] text-xl font-black text-white transition hover:bg-[rgba(31,26,20,0.76)]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="다음 이미지"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[rgba(31,26,20,0.62)] text-xl font-black text-white transition hover:bg-[rgba(31,26,20,0.76)]"
                >
                  ›
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[rgba(31,26,20,0.62)] px-3 py-1 text-[0.78rem] font-semibold text-white">
                  {currentImageIndex + 1} / {images.length}
                </div>
              </>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          {stars.map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => onReviewChange(star)}
              className={`text-[2.5rem] leading-none ${
                star <= review ? 'text-[#ffd84d]' : 'text-[#d6d2ca]'
              }`}
              aria-label={`${star}점`}
            >
              ★
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={review < 1 || isSubmitting}
          className="mt-6 w-full rounded-[12px] bg-[#ffe13a] px-4 py-2.5 text-[0.95rem] font-black text-[var(--yd-text)] disabled:bg-[#e5dcc0] disabled:text-[#8d846f]"
        >
          {isSubmitting ? '리뷰를 평가하는 중...' : '리뷰 평가 완료'}
        </button>
      </div>
    </div>
  );
};

export default ParentQuestReviewModal;

import { useRef } from 'react';
import { type QuestItem, type QuestUploadImage } from '@/constants/quest.ts';

interface QuestReviewModalProps {
  quest: QuestItem | null;
  images: QuestUploadImage[];
  open: boolean;
  isSubmitting?: boolean;
  onClose: () => void;
  onAddImages: (files: FileList | null) => void;
  onRemoveImage: (imageId: string) => void;
  onSubmit: () => void;
}

const QuestReviewModal = ({
  quest,
  images,
  open,
  isSubmitting = false,
  onClose,
  onAddImages,
  onRemoveImage,
  onSubmit,
}: QuestReviewModalProps) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isUploadLimitReached = images.length >= 4;

  if (!open || !quest) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(33,25,17,0.35)] px-4 py-6">
      <button type="button" aria-label="닫기" className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[390px] rounded-[24px] bg-white px-5 pb-6 pt-5 shadow-[0_20px_48px_rgba(0,0,0,0.22)]">
        <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-[rgba(63,44,28,0.16)]" />

        <div>
          <h3 className="text-[1.2rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{quest.title}</h3>
          <p className="mt-1 text-[1rem] font-black text-[var(--yd-text)]">{quest.rewardText}</p>
        </div>

        <div className="mt-5 max-h-[46vh] space-y-4 overflow-y-auto pr-1">
          {images.map((image) => (
            <div key={image.id} className="relative">
              <img
                src={image.url}
                alt={image.name}
                className="h-[180px] w-full rounded-[4px] object-cover"
              />
              <button
                type="button"
                onClick={() => onRemoveImage(image.id)}
                aria-label="이미지 삭제"
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(33,25,17,0.72)] text-sm font-black text-white"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(event) => {
            onAddImages(event.target.files);
            event.target.value = '';
          }}
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploadLimitReached || isSubmitting}
          className="mt-6 flex w-full items-center justify-center rounded-[12px] border border-[var(--yd-text)] bg-white px-4 py-3 text-[1rem] font-black text-[var(--yd-text)] disabled:border-[rgba(63,44,28,0.18)] disabled:text-[rgba(63,44,28,0.35)]"
        >
          + 이미지 추가하기
        </button>

        <p className="mt-2 text-[0.78rem] font-bold text-[var(--yd-text-soft)]">
          이미지는 1장 이상, 최대 4장까지 올릴 수 있어요.
        </p>

        <button
          type="button"
          onClick={onSubmit}
          disabled={images.length < 1 || images.length > 4 || isSubmitting}
          className="mt-3 w-full rounded-[12px] bg-[#ffe13a] px-4 py-3 text-[1rem] font-black text-[var(--yd-text)] disabled:bg-[#e5dcc0] disabled:text-[#8d846f]"
        >
          {isSubmitting ? '업로드 중...' : '리뷰 요청하기'}
        </button>
      </div>
    </div>
  );
};

export default QuestReviewModal;

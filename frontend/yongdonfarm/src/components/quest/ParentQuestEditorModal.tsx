import { type ParentQuestCategory } from '@/constants/parentQuest.ts';

interface ParentQuestEditorModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  title: string;
  category: ParentQuestCategory;
  description: string;
  reward: string;
  categories: Array<{ key: ParentQuestCategory; label: string }>;
  onTitleChange: (value: string) => void;
  onCategoryChange: (value: ParentQuestCategory) => void;
  onDescriptionChange: (value: string) => void;
  onRewardChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const ParentQuestEditorModal = ({
  open,
  mode,
  title,
  category,
  description,
  reward,
  categories,
  onTitleChange,
  onCategoryChange,
  onDescriptionChange,
  onRewardChange,
  onClose,
  onSubmit,
}: ParentQuestEditorModalProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(31,26,20,0.46)] px-5">
      <button type="button" aria-label="닫기" className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-[440px] rounded-[24px] bg-white px-6 py-6 shadow-[0_24px_48px_rgba(31,26,20,0.18)]">
        <h2 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
          {mode === 'create' ? '일과 생성하기' : '일과 수정하기'}
        </h2>

        <div className="mt-6 space-y-5">
          <label className="block space-y-2.5">
            <span className="text-[1rem] font-black text-[var(--yd-text)]">일과 이름</span>
            <input
              type="text"
              value={title}
              onChange={(event) => onTitleChange(event.target.value)}
              className="w-full rounded-[16px] border border-[rgba(31,26,20,0.9)] px-4 py-2.5 text-right text-[0.95rem] font-black text-[var(--yd-text)] outline-none"
            />
          </label>

          <label className="block space-y-2.5">
            <span className="text-[1rem] font-black text-[var(--yd-text)]">일과 카테고리</span>
            <div className="relative">
              <select
                value={category}
                onChange={(event) => onCategoryChange(event.target.value as ParentQuestCategory)}
                className="w-full appearance-none rounded-[16px] border border-[rgba(31,26,20,0.9)] px-4 py-2.5 pr-12 text-right text-[0.95rem] font-black text-[var(--yd-text)] outline-none"
              >
                {categories.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-lg text-[var(--yd-text-soft)]">
                ▾
              </span>
            </div>
          </label>

          <label className="block space-y-2.5">
            <span className="text-[1rem] font-black text-[var(--yd-text)]">일과 설명</span>
            <input
              type="text"
              value={description}
              onChange={(event) => onDescriptionChange(event.target.value)}
              className="w-full rounded-[16px] border border-[rgba(31,26,20,0.9)] px-4 py-2.5 text-right text-[0.95rem] font-black text-[var(--yd-text)] outline-none"
            />
          </label>

          <label className="block space-y-2.5">
            <span className="text-[1rem] font-black text-[var(--yd-text)]">일과 보상</span>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                value={reward}
                onChange={(event) => onRewardChange(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full rounded-[16px] border border-[rgba(31,26,20,0.9)] px-4 py-2.5 pr-14 text-right text-[0.95rem] font-black text-[var(--yd-text)] outline-none"
              />
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[0.9rem] font-black text-[#a6a19a]">
                원
              </span>
            </div>
          </label>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[12px] bg-[#dddddf] px-5 py-2.5 text-[0.95rem] font-black text-[var(--yd-text)]"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-[12px] border border-[rgba(240,207,76,0.35)] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-5 py-2.5 text-[0.95rem] font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.2)]"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentQuestEditorModal;

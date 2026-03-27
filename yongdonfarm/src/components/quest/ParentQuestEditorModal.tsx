import { type ParentQuestCategory } from '@/constants/parentQuest';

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

      <div className="relative z-10 w-full max-w-[500px] rounded-[28px] bg-white px-8 py-8 shadow-[0_24px_48px_rgba(31,26,20,0.18)]">
        <h2 className="text-[1.95rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
          {mode === 'create' ? '새로운 일과 생성하기' : '일과 수정하기'}
        </h2>

        <div className="mt-8 space-y-6">
          <label className="block space-y-3">
            <span className="text-[1.1rem] font-black text-[var(--yd-text)]">심부름 제목</span>
            <input
              type="text"
              value={title}
              onChange={(event) => onTitleChange(event.target.value)}
              className="w-full rounded-[18px] border border-[rgba(31,26,20,0.9)] px-5 py-3 text-right text-[1rem] font-black text-[var(--yd-text)] outline-none"
            />
          </label>

          <label className="block space-y-3">
            <span className="text-[1.1rem] font-black text-[var(--yd-text)]">심부름 분류</span>
            <div className="relative">
              <select
                value={category}
                onChange={(event) => onCategoryChange(event.target.value as ParentQuestCategory)}
                className="w-full appearance-none rounded-[18px] border border-[rgba(31,26,20,0.9)] px-5 py-3 pr-12 text-right text-[1rem] font-black text-[var(--yd-text)] outline-none"
              >
                {categories.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-[var(--yd-text-soft)]">
                ˅
              </span>
            </div>
          </label>

          <label className="block space-y-3">
            <span className="text-[1.1rem] font-black text-[var(--yd-text)]">심부름 내용</span>
            <input
              type="text"
              value={description}
              onChange={(event) => onDescriptionChange(event.target.value)}
              className="w-full rounded-[18px] border border-[rgba(31,26,20,0.9)] px-5 py-3 text-right text-[1rem] font-black text-[var(--yd-text)] outline-none"
            />
          </label>

          <label className="block space-y-3">
            <span className="text-[1.1rem] font-black text-[var(--yd-text)]">심부름 보상</span>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                value={reward}
                onChange={(event) => onRewardChange(event.target.value.replace(/[^0-9]/g, ''))}
                className="w-full rounded-[18px] border border-[rgba(31,26,20,0.9)] px-5 py-3 pr-14 text-right text-[1rem] font-black text-[var(--yd-text)] outline-none"
              />
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[0.95rem] font-black text-[#a6a19a]">
                원
              </span>
            </div>
          </label>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[14px] bg-[#dddddf] px-5 py-3 text-[1rem] font-black text-[var(--yd-text)]"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-[14px] bg-[var(--yd-accent)] px-5 py-3 text-[1rem] font-black text-[var(--yd-text)]"
          >
            완료
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentQuestEditorModal;

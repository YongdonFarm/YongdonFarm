import { type QuestItem } from '@/constants/quest';

const QuestTag = ({ label }: { label: string }) => (
  <span className="inline-flex rounded-full bg-[#f4f1ed] px-4 py-2.5 text-[0.88rem] font-black text-[var(--yd-text-soft)]">
    {label}
  </span>
);

const QuestRating = ({ value }: { value: number }) => (
  <div className="flex items-center gap-1 text-[1.85rem] leading-none">
    {Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < value ? 'text-[#ffd633]' : 'text-[rgba(47,38,29,0.18)]'}>
        ★
      </span>
    ))}
  </div>
);

interface QuestCardProps {
  item: QuestItem;
  onCompleteClick?: () => void;
}

const QuestCard = ({ item, onCompleteClick }: QuestCardProps) => (
  <article className="rounded-[30px] border border-[rgba(63,44,28,0.18)] bg-white px-5 py-5 shadow-[0_10px_24px_rgba(121,93,36,0.05)]">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-[1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{item.title}</h3>
        <p className="mt-1 text-[0.72rem] font-bold leading-4 text-[var(--yd-text-soft)]">
          {item.description}
        </p>
        <p className="mt-1 text-[0.9rem] font-black tracking-[-0.02em] text-[var(--yd-text)]">
          {item.rewardText}
        </p>
        {item.completedDate ? (
          <p className="mt-2 text-[0.72rem] font-bold leading-4 text-[var(--yd-text-soft)]">
            {item.completedDate}
          </p>
        ) : null}
      </div>
      <QuestTag label={item.tag} />
    </div>

    {item.status === 'before' ? (
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          className="min-w-[160px] rounded-[10px] bg-[#ffe13a] px-5 py-3 text-[0.85rem] font-black text-[var(--yd-text)]"
        >
          {item.primaryActionLabel}
        </button>
      </div>
    ) : null}

    {item.status === 'doing' ? (
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          className="rounded-[10px] bg-[#d9d9d9] px-4 py-3 text-[0.85rem] font-black text-[var(--yd-text)]"
        >
          {item.secondaryActionLabel}
        </button>
        <button
          type="button"
          onClick={onCompleteClick}
          className="rounded-[10px] bg-[#ffe13a] px-4 py-3 text-[0.85rem] font-black text-[var(--yd-text)]"
        >
          {item.primaryActionLabel}
        </button>
      </div>
    ) : null}

    {item.status === 'done' ? (
      <div className="mt-4 flex items-end justify-between gap-3">
        {typeof item.rating === 'number' ? (
          <QuestRating value={item.rating} />
        ) : (
          <button
            type="button"
            className="ml-auto rounded-[10px] bg-[#ffe13a] px-5 py-3 text-[0.85rem] font-black text-[var(--yd-text)]"
          >
            {item.primaryActionLabel}
          </button>
        )}
      </div>
    ) : null}
  </article>
);

export default QuestCard;

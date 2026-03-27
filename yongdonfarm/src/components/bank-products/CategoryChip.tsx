interface CategoryChipProps {
  active: boolean;
  label: string;
  onClick: () => void;
}

const CategoryChip = ({ active, label, onClick }: CategoryChipProps) => (
  <button
    type="button"
    onClick={onClick}
    className={[
      'rounded-full border px-4 py-2 text-[0.9rem] font-black transition',
      active
        ? 'border-[#f3dc80] bg-[#ffe98c] text-[var(--yd-text)] shadow-[0_10px_20px_rgba(243,208,92,0.24)]'
        : 'border-[rgba(63,44,28,0.22)] bg-white text-[var(--yd-text-soft)]',
    ].join(' ')}
  >
    {label}
  </button>
);

export default CategoryChip;

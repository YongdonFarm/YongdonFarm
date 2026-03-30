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
        ? 'border-[#e5c75a] bg-[linear-gradient(180deg,#ffe88f_0%,#f3d25a_100%)] text-[var(--yd-text)] shadow-[0_12px_22px_rgba(170,130,39,0.22)]'
        : 'border-[rgba(223,191,105,0.26)] bg-[rgba(255,252,242,0.94)] text-[var(--yd-text-soft)]',
    ].join(' ')}
  >
    {label}
  </button>
);

export default CategoryChip;

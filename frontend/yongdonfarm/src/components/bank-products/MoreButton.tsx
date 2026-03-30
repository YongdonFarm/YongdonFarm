import FilterDropdownIcon from '@/assets/icons/filter-dropdown.svg?react';

interface MoreButtonProps {
  visibleCount: number;
  totalCount: number;
  expanded: boolean;
  onClick: () => void;
}

const MoreButton = ({ visibleCount, totalCount, expanded, onClick }: MoreButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className="flex w-full items-center justify-center gap-1.5 rounded-[16px] border border-[rgba(223,191,105,0.5)] bg-[linear-gradient(180deg,#fff0b0_0%,#f2d15c_100%)] px-4 py-3 text-[0.9rem] font-black text-[rgba(63,44,28,0.8)] shadow-[0_14px_24px_rgba(170,130,39,0.12)]"
  >
    <span>{expanded ? '접기' : `더보기(${visibleCount}/${totalCount})`}</span>
    <FilterDropdownIcon
      className={`h-5 w-5 shrink-0 transition-transform ${expanded ? '' : 'rotate-180'}`}
      aria-hidden="true"
    />
  </button>
);

export default MoreButton;

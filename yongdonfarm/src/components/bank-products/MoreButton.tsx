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
    className="flex w-full items-center justify-center gap-1 rounded-[14px] bg-[#f6f5f7] px-4 py-3 text-[0.9rem] font-black text-[var(--yd-text-soft)]"
  >
    <span>{expanded ? `접기(${visibleCount}/${totalCount})` : `더보기(${visibleCount}/${totalCount})`}</span>
    <span className="text-base leading-none">{expanded ? '⌃' : '⌄'}</span>
  </button>
);

export default MoreButton;

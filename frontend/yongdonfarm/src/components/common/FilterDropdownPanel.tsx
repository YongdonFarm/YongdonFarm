import { type ReactNode, useEffect, useRef, useState } from 'react';

interface FilterDropdownPanelProps {
  summary: string;
  iconSrc: string;
  iconAlt?: string;
  children: ReactNode;
}

const FilterDropdownPanel = ({
  summary,
  iconSrc,
  iconAlt = '필터 열기',
  children,
}: FilterDropdownPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 text-sm font-bold text-[var(--yd-text-soft)]">{summary}</p>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? '필터 닫기' : '필터 열기'}
          aria-expanded={isOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--yd-border)] bg-[var(--yd-surface-strong)] shadow-[0_10px_20px_rgba(112,82,24,0.08)] transition hover:bg-white"
        >
          <img
            src={iconSrc}
            alt={iconAlt}
            className={`h-5 w-5 transition ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {isOpen ? (
        <div className="mt-3 w-full rounded-[28px] border border-[var(--yd-border)] bg-[var(--yd-surface)] p-6 shadow-[0_24px_48px_rgba(118,88,29,0.18)]">
          <div className="space-y-6">{children}</div>
        </div>
      ) : null}
    </div>
  );
};

export default FilterDropdownPanel;

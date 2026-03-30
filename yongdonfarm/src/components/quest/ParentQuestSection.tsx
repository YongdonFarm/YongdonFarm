import { type ReactNode, useState } from 'react';
import filterDropdownIcon from '@/assets/icons/filter-dropdown.svg';

interface ParentQuestSectionProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

const ParentQuestSection = ({ title, children, footer }: ParentQuestSectionProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <section className="space-y-4">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex items-center gap-1.5"
      >
        <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h2>
        <img
          src={filterDropdownIcon}
          alt=""
          className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? '' : 'rotate-180'}`}
        />
      </button>
      {isOpen ? children : null}
      {isOpen && footer ? <div>{footer}</div> : null}
    </section>
  );
};

export default ParentQuestSection;

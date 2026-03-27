import { type ReactNode } from 'react';

interface ParentQuestSectionProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

const ParentQuestSection = ({ title, children, footer }: ParentQuestSectionProps) => {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-1">
        <h2 className="text-[1.15rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h2>
        <span className="text-lg font-black text-[var(--yd-text)]">^</span>
      </div>
      {children}
      {footer ? <div>{footer}</div> : null}
    </section>
  );
};

export default ParentQuestSection;

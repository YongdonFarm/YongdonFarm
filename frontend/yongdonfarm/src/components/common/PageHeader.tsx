import { type ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
}

const PageHeader = ({ title, leftSlot, rightSlot }: PageHeaderProps) => {
  return (
    <header className="flex items-center justify-between px-5 pt-6">
      <div className="flex w-12 items-center justify-start">{leftSlot}</div>
      <h1 className="text-[1.35rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">{title}</h1>
      <div className="flex w-12 items-center justify-end">{rightSlot}</div>
    </header>
  );
};

export default PageHeader;

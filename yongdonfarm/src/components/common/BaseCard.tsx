import { type ReactNode } from 'react';
import clsx from 'clsx';

interface BaseCardProps {
  children: ReactNode;
  className?: string;
  tone?: 'white' | 'yellow';
}

const toneMap = {
  white:
    'border border-[var(--yd-border)] bg-[linear-gradient(180deg,rgba(255,252,244,0.96)_0%,rgba(255,248,232,0.96)_100%)] shadow-[var(--yd-shadow)]',
  yellow:
    'border border-[#dfbf69] bg-[linear-gradient(180deg,#f8e28b_0%,#f1d465_100%)] shadow-[0_18px_32px_rgba(170,130,39,0.18)]',
};

const BaseCard = ({ children, className, tone = 'white' }: BaseCardProps) => {
  return (
    <section className={clsx('rounded-[30px] p-5', toneMap[tone], className)}>
      {children}
    </section>
  );
};

export default BaseCard;

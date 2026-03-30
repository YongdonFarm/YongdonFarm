import { type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
}

const ActionButton = ({
  children,
  fullWidth = true,
  className,
  ...props
}: ActionButtonProps) => {
  return (
    <button
      className={clsx(
        'rounded-[18px] border border-[var(--yd-border)] bg-[var(--yd-surface-strong)] px-4 py-3 text-sm font-bold text-[var(--yd-text)] shadow-[0_10px_18px_rgba(121,93,36,0.08)] transition hover:-translate-y-0.5',
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default ActionButton;

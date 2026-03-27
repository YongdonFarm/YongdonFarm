import { type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
}

const PrimaryButton = ({
  children,
  fullWidth = true,
  className,
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      className={clsx(
        'rounded-[20px] bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] px-5 py-4 text-sm font-black text-[var(--yd-text)] shadow-[0_12px_24px_rgba(209,165,42,0.28)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#e5dcc0] disabled:text-[#8d846f] disabled:shadow-none',
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;

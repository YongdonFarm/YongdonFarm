import clsx from 'clsx';
import { type BottomTabItem } from '@/types/navigation.ts';

interface BottomTabBarProps {
  items: BottomTabItem[];
}

const BottomTabBar = ({ items }: BottomTabBarProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-[var(--yd-border)] bg-[rgba(255,250,240,0.96)] px-4 py-3 backdrop-blur">
      <ul className="mx-auto flex max-w-md items-center justify-between">
        {items.map((item) => {
          const iconSrc = item.active && item.activeIcon ? item.activeIcon : item.icon;

          return (
            <li key={item.key}>
              <button
                onClick={item.onClick}
                className="flex w-[4.5rem] flex-col items-center gap-1"
              >
                <img
                  src={iconSrc}
                  alt=""
                  className="h-6 w-6 object-contain"
                  aria-hidden="true"
                />
                <span
                  className={clsx(
                    'text-center text-[0.68rem] font-bold leading-[1.2]',
                    item.active ? 'text-[var(--yd-accent)]' : 'text-[#b8a17b]'
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomTabBar;

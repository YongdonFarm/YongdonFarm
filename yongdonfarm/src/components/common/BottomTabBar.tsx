import clsx from 'clsx';
import { type BottomTabItem } from '@/types/navigation';

interface BottomTabBarProps {
  items: BottomTabItem[];
}

const BottomTabBar = ({ items }: BottomTabBarProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-[var(--yd-border)] bg-[rgba(255,250,240,0.96)] px-4 py-3 backdrop-blur">
      <ul className="mx-auto flex max-w-md items-center justify-between">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.key}>
              <button onClick={item.onClick} className="flex w-16 flex-col items-center gap-1">
                <Icon
                  className={clsx(
                    'h-6 w-6',
                    item.active ? 'text-[var(--yd-accent)]' : 'text-[#b8a17b]'
                  )}
                />
                <span
                  className={clsx(
                    'text-xs font-bold',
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

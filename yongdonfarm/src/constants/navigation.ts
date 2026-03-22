import HomeIcon from '@/assets/icons/home.svg?react';
import MedalIcon from '@/assets/icons/medal.svg?react';
import StoreIcon from '@/assets/icons/store.svg?react';
import WalletIcon from '@/assets/icons/wallet.svg?react';
import { type BottomTabItem } from '@/types/navigation';

interface HomeTabOptions {
  activeKey?: string;
  onTabClick?: (key: string) => void;
}

const createTabItem = (
  key: string,
  label: string,
  icon: BottomTabItem['icon'],
  { activeKey, onTabClick }: HomeTabOptions
): BottomTabItem => ({
  key,
  label,
  icon,
  active: key === activeKey,
  onClick: onTabClick ? () => onTabClick(key) : undefined,
});

export const createParentHomeTabs = (options: HomeTabOptions = {}): BottomTabItem[] => [
  createTabItem('home', '홈', HomeIcon, options),
  createTabItem('wallet', '용돈관리', WalletIcon, options),
  createTabItem('mission', '심부름', MedalIcon, options),
  createTabItem('store', '상점', StoreIcon, options),
];

export const createChildHomeTabs = (options: HomeTabOptions = {}): BottomTabItem[] => [
  createTabItem('home', '홈', HomeIcon, options),
  createTabItem('allowance', '상품', WalletIcon, options),
  createTabItem('review', '오늘의 일과', MedalIcon, options),
  createTabItem('store', '나의 곳간', StoreIcon, options),
];

export const parentHomeTabs = createParentHomeTabs({ activeKey: 'home' });
export const childHomeTabs = createChildHomeTabs({ activeKey: 'home' });

import homeIcon from '@/assets/icons/home.png';
import homeSelectIcon from '@/assets/icons/home-select.png';
import storeIcon from '@/assets/icons/store.png';
import storeSelectIcon from '@/assets/icons/store-select.png';
import walletIcon from '@/assets/icons/wallet.png';
import walletSelectIcon from '@/assets/icons/wallet-select.png';
import workIcon from '@/assets/icons/work.png';
import workSelectIcon from '@/assets/icons/work-select.png';
import { type BottomTabItem } from '@/types/navigation.ts';

interface HomeTabOptions {
  activeKey?: string;
  onTabClick?: (key: string) => void;
}

const createTabItem = (
  key: string,
  label: string,
  icon: BottomTabItem['icon'],
  activeIcon: BottomTabItem['activeIcon'],
  { activeKey, onTabClick }: HomeTabOptions
): BottomTabItem => ({
  key,
  label,
  icon,
  activeIcon,
  active: key === activeKey,
  onClick: onTabClick ? () => onTabClick(key) : undefined,
});

export const createParentHomeTabs = (options: HomeTabOptions = {}): BottomTabItem[] => [
  createTabItem('home', '홈', homeIcon, homeSelectIcon, options),
  createTabItem('loan', '자녀의 대출', walletIcon, walletSelectIcon, options),
  createTabItem('quest', '자녀의 일과', workIcon, workSelectIcon, options),
  createTabItem('store', '자녀의 곳간', storeIcon, storeSelectIcon, options),
];

export const createChildHomeTabs = (options: HomeTabOptions = {}): BottomTabItem[] => [
  createTabItem('home', '홈', homeIcon, homeSelectIcon, options),
  createTabItem('product', '금융상품', walletIcon, walletSelectIcon, options),
  createTabItem('quest', '오늘의 일과', workIcon, workSelectIcon, options),
  createTabItem('store', '나의 곳간', storeIcon, storeSelectIcon, options),
];

export const parentHomeTabs = createParentHomeTabs({ activeKey: 'home' });
export const childHomeTabs = createChildHomeTabs({ activeKey: 'home' });

import HomeIcon from '@/assets/icons/home.svg?react';
import WalletIcon from '@/assets/icons/wallet.svg?react';
import MedalIcon from '@/assets/icons/medal.svg?react';
import StoreIcon from '@/assets/icons/store.svg?react';
import { type BottomTabItem } from '@/types/navigation';

export const parentHomeTabs: BottomTabItem[] = [
  { key: 'home', label: '홈', icon: HomeIcon, active: true },
  { key: 'wallet', label: '자녀의 대출', icon: WalletIcon },
  { key: 'mission', label: '자녀의 일과', icon: MedalIcon },
  { key: 'store', label: '자녀의 곳간', icon: StoreIcon },
];

export const childHomeTabs: BottomTabItem[] = [
  { key: 'home', label: '홈', icon: HomeIcon, active: true },
  { key: 'allowance', label: '상품', icon: WalletIcon },
  { key: 'review', label: '오늘의 일과', icon: MedalIcon },
  { key: 'store', label: '나의 곳간', icon: StoreIcon },
];

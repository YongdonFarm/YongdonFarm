import HomeIcon from '@/assets/icons/home.svg?react';
import WalletIcon from '@/assets/icons/wallet.svg?react';
import MedalIcon from '@/assets/icons/medal.svg?react';
import StoreIcon from '@/assets/icons/store.svg?react';
import { type BottomTabItem } from '@/types/navigation';

export const parentHomeTabs: BottomTabItem[] = [
  { key: 'home', label: '홈', icon: HomeIcon, active: true },
  { key: 'wallet', label: '지갑', icon: WalletIcon },
  { key: 'mission', label: '미션', icon: MedalIcon },
  { key: 'store', label: '상점', icon: StoreIcon },
];

export const childHomeTabs: BottomTabItem[] = [
  { key: 'home', label: '홈', icon: HomeIcon, active: true },
  { key: 'allowance', label: '용돈', icon: WalletIcon },
  { key: 'review', label: '평가', icon: MedalIcon },
  { key: 'store', label: '상점', icon: StoreIcon },
];

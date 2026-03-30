export interface BottomTabItem {
  key: string;
  label: string;
  icon: string;
  activeIcon?: string;
  active?: boolean;
  onClick?: () => void;
}

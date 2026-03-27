import { type ComponentType } from 'react';

export interface BottomTabItem {
  key: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  active?: boolean;
  onClick?: () => void;
}
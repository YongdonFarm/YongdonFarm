export type QuestStatus = 'before' | 'doing' | 'done';

export interface QuestItem {
  id: string;
  title: string;
  description: string;
  rewardText: string;
  tag: string;
  status: QuestStatus;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  completedDate?: string;
  rating?: number;
}

export interface QuestUploadImage {
  id: string;
  url: string;
  name: string;
}

export const questStatusOptions: Array<{ key: QuestStatus; label: string }> = [
  { key: 'before', label: '완료 전' },
  { key: 'doing', label: '진행 중' },
  { key: 'done', label: '완료 후' },
];

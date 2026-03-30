export type QuestStatus = 'before' | 'doing' | 'done';

export interface QuestItem {
  id: string;
  childQuestId: number;
  title: string;
  description: string;
  rewardText: string;
  tag: string;
  status: QuestStatus;
  primaryActionLabel?: string;
  primaryActionDisabled?: boolean;
  secondaryActionLabel?: string;
  completedDate?: string;
  rating?: number;
}

export interface QuestUploadImage {
  id: string;
  url: string;
  name: string;
  file: File;
}

export const questStatusOptions: Array<{ key: QuestStatus; label: string }> = [
  { key: 'before', label: '시작 전' },
  { key: 'doing', label: '진행 중' },
  { key: 'done', label: '완료' },
];

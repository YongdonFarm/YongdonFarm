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

export const questItems: QuestItem[] = [
  {
    id: 'quest-1',
    title: '집 청소하기',
    description: '거실 청소 좀 해라',
    rewardText: '20,000원 보상',
    tag: '가사 분담',
    status: 'before',
    primaryActionLabel: '시작하기',
  },
  {
    id: 'quest-2',
    title: '설거지 하기',
    description: '설거지 좀 해라',
    rewardText: '5,000원 보상',
    tag: '가사 분담',
    status: 'before',
    primaryActionLabel: '시작하기',
  },
  {
    id: 'quest-3',
    title: '빨래 널기',
    description: '빨래 정리까지 끝내기',
    rewardText: '5,000원 보상',
    tag: '가사 분담',
    status: 'before',
    primaryActionLabel: '시작하기',
  },
  {
    id: 'quest-4',
    title: '집 청소하기',
    description: '거실 청소 좀 해라',
    rewardText: '20,000원 보상',
    tag: '가사 분담',
    status: 'doing',
    secondaryActionLabel: '취소하기',
    primaryActionLabel: '완료하기',
  },
  {
    id: 'quest-5',
    title: '방 정리하기',
    description: '책상 위랑 바닥 정리하기',
    rewardText: '8,000원 보상',
    tag: '가사 분담',
    status: 'doing',
    secondaryActionLabel: '취소하기',
    primaryActionLabel: '완료하기',
  },
  {
    id: 'quest-6',
    title: '집 청소하기',
    description: '거실 청소 좀 해라',
    rewardText: '20,000원 지급 대기 중...',
    tag: '가사 분담',
    status: 'done',
    completedDate: '완료 일자 - 2026.03.15',
    primaryActionLabel: '리뷰 대기중...',
  },
  {
    id: 'quest-7',
    title: '설거지 하기',
    description: '거실 청소 좀 해라',
    rewardText: '5,000원 지급완료',
    tag: '가사 분담',
    status: 'done',
    completedDate: '완료 일자 - 2026.03.15',
    rating: 4,
  },
  {
    id: 'quest-8',
    title: '빨래 널기',
    description: '거실 청소 좀 해라',
    rewardText: '5,000원 지급완료',
    tag: '가사 분담',
    status: 'done',
    completedDate: '완료 일자 - 2026.03.15',
    rating: 1,
  },
];

export type ParentQuestCategory = 'housework' | 'study' | 'life';

export interface ParentQuestPendingReview {
  id: number;
  title: string;
  reward: number;
  completedDate: string;
}

export interface ParentQuestMission {
  id: number;
  category: ParentQuestCategory;
  title: string;
  description: string;
  reward: number;
}

export interface ParentQuestReport {
  id: number;
  title: string;
  semester: string;
  reward: number;
}

export interface ParentQuestMockData {
  reviewScore: number;
  pendingReview: ParentQuestPendingReview | null;
  categories: Array<{ key: ParentQuestCategory; label: string }>;
  todaysMissions: ParentQuestMission[];
  reports: ParentQuestReport[];
}

export const parentQuestMockData: ParentQuestMockData = {
  reviewScore: 4,
  pendingReview: {
    id: 1,
    title: '거실 청소하기',
    reward: 20000,
    completedDate: '2026.03.15',
  },
  categories: [
    { key: 'housework', label: '가사 분담' },
    { key: 'study', label: '학업 및 자기계발' },
    { key: 'life', label: '가족 및 생활' },
  ],
  todaysMissions: [
    {
      id: 1,
      category: 'housework',
      title: '분리수거의 달인',
      description: '집안의 재활용 쓰레기 분류 및 배출',
      reward: 15000,
    },
    {
      id: 2,
      category: 'housework',
      title: '세탁물 정리 정돈',
      description: '건조된 빨래 개기 및 가족별 옷장에 넣기',
      reward: 15000,
    },
    {
      id: 3,
      category: 'housework',
      title: '식사 후 뒷정리',
      description: '저녁 식사 후 설거지 및 싱크대 정리',
      reward: 15000,
    },
    {
      id: 4,
      category: 'life',
      title: '반려견 산책 가이드',
      description: '30분 이상 강아지 산책 및 발 닦아주기',
      reward: 15000,
    },
  ],
  reports: [
    {
      id: 1,
      title: '이번 중간고사 평균 점수 90점',
      semester: '2025학년도 2학기',
      reward: 100000,
    },
  ],
};

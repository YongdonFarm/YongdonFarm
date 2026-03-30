export type ParentQuestCategory = 'housework' | 'study' | 'life';

export interface ParentQuestPendingReview {
  childQuestId: number;
  title: string;
  reward: number;
  completedDate: string;
  images: string[];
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
  childQuestId?: number;
  title: string;
  subtitle: string;
  status?: string;
  reward: number;
}

export interface ParentQuestTemplate {
  id: number;
  category: ParentQuestCategory;
  title: string;
  description: string;
  reward: number;
}

export const parentQuestCategories: Array<{ key: ParentQuestCategory; label: string }> = [
  { key: 'housework', label: '집안일' },
  { key: 'study', label: '공부' },
  { key: 'life', label: '생활' },
];

const parentQuestCategoryAliases: Record<string, ParentQuestCategory> = {
  집안일: 'housework',
  HOUSEHOLD: 'housework',
  공부: 'study',
  STUDY: 'study',
  생활: 'life',
  LIFE: 'life',
};

export const parseParentQuestCategory = (category: string): ParentQuestCategory =>
  parentQuestCategoryAliases[category.replace(/\s+/g, '')] ?? 'life';

const parentQuestCategoryQueryMap: Record<ParentQuestCategory, string> = {
  housework: 'HOUSEHOLD',
  study: 'STUDY',
  life: 'LIFE',
};

export const toParentQuestCategoryQuery = (category: ParentQuestCategory) =>
  parentQuestCategoryQueryMap[category];

export const toParentQuestTemplateCategoryQuery = (category: ParentQuestCategory) =>
  parentQuestCategoryQueryMap[category];

import { apiFetchJson } from '@/api/client.ts';
import type { ApiResponse } from '@/api/types.ts';

export type CreditHistoryChangeType = 'INCREASE' | 'DECREASE';

export interface CreditHistoryItem {
  creditScoreId: number;
  date: string;
  changeType: CreditHistoryChangeType;
  scoreDelta: number;
  description: string;
  beforeScore: number;
  afterScore: number;
}

export interface CreditHistoryListData {
  histories: CreditHistoryItem[];
}

export interface CreditHistoryCursor {
  cursorCreatedAt?: string;
  cursorId?: number;
  size?: number;
}

const DEFAULT_PAGE_SIZE = 30;

export const getCreditHistories = ({
  cursorCreatedAt,
  cursorId,
  size = DEFAULT_PAGE_SIZE,
}: CreditHistoryCursor = {}) => {
  const searchParams = new URLSearchParams();
  searchParams.set('size', String(size));

  if (cursorCreatedAt) {
    searchParams.set('cursorCreatedAt', cursorCreatedAt);
  }

  if (typeof cursorId === 'number') {
    searchParams.set('cursorId', String(cursorId));
  }

  return apiFetchJson<ApiResponse<CreditHistoryListData>>(`/credit?${searchParams.toString()}`);
};

export const CREDIT_HISTORY_PAGE_SIZE = DEFAULT_PAGE_SIZE;

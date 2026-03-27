import { apiFetch, apiFetchJson } from '@/api/client';
import type { ApiEmptyResponse, ApiResponse } from '@/api/types';

export interface ParentChildSummary {
  childId: number;
  nickname: string;
  profileImageUrl: string;
}

export interface ParentMeData {
  nickname: string;
  profileImageUrl: string;
  children: ParentChildSummary[];
}

export interface ParentChildHomeData {
  childName: string;
  amount: number;
  totalLoan: number;
  creditScore: number;
  waitLoanCount: number;
  waitQuestCount: number;
}

export interface ParentChildLoanRateData {
  loanRate: number;
}

export interface ParentUserLoanItem {
  userLoanId: number;
  loanName: string;
  joinedAt: string;
  loanRate: number;
  principalAmount: number;
  remainingAmount: number;
}

export interface ParentWaitLoanItem {
  userLoanId: number;
  loanName: string;
  principalAmount: number;
}

export interface ParentChildLoansData {
  loanRate: number;
  userLoan: ParentUserLoanItem[];
  waitLoan: ParentWaitLoanItem[];
}

export type ParentMoneySearchSort = 'LATEST' | 'OLDEST';

export interface ParentMoneySearchPayload {
  dateFrom: string;
  dateTo: string;
  sort: ParentMoneySearchSort;
}

export interface ParentMoneySearchItem {
  transactionSummary: string;
  transactionBalance: number;
  transactionDate: string;
  transactionAfterBalance: number;
}

export interface ParentMoneySearchData {
  paymentList: ParentMoneySearchItem[];
}

export interface ParentChildAllowanceData {
  amount: number;
  paymentDay: number;
}

export interface ParentGranaryDepositItem {
  depositId: number;
  accountName: string;
  depositBalance: number;
  interestRate: number;
  accountCreateDate: string;
  accountExpiryDate: string;
  rewardItem: string | null;
}

export interface ParentGranarySavingItem {
  savingId: number;
  accountName: string;
  totalBalance: number;
  interestRate: number;
  accountCreateDate: string;
  accountExpiryDate: string;
  rewardItem: string | null;
}

export interface ParentChildGranaryData {
  childDeposit: ParentGranaryDepositItem[];
  childSaving: ParentGranarySavingItem[];
}

export type ParentGranaryRewardType = 'DEPOSIT' | 'SAVING';

export interface ParentGranaryRewardPayload {
  granaryType: ParentGranaryRewardType;
  granaryId: number;
  reward: string;
}

export interface ParentGranaryRewardDeletePayload {
  granaryType: ParentGranaryRewardType;
  granaryId: number;
}

export type ParentLoanHistorySort = 'LATEST' | 'OLDEST';
export type ParentLoanHistoryType = 'ALL' | 'DEPOSIT' | 'WITHDRAW';

export interface ParentLoanHistorySearchPayload {
  dateForm: string;
  dateTo: string;
  type: ParentLoanHistoryType;
  sort: ParentLoanHistorySort;
}

export interface ParentLoanHistoryTransaction {
  transactionSummary: string;
  transactionBalance: number;
  transactionDate: string;
  transactionAfterBalance: number;
  transactionType: string;
}

export interface ParentLoanHistoryData {
  loanName: string;
  joinedAt: string;
  loanRate: number;
  principalAmount: number;
  remainingAmount: number;
  userLoanList: ParentLoanHistoryTransaction[];
}

export type ParentCreditHistoryChangeType = 'INCREASE' | 'DECREASE';

export interface ParentCreditHistoryItem {
  creditScoreId: number;
  date: string;
  changeType: ParentCreditHistoryChangeType;
  scoreDelta: number;
  description: string;
  beforeScore: number;
  afterScore: number;
}

export interface ParentCreditHistoryData {
  histories: ParentCreditHistoryItem[];
}

export interface ParentCreditHistoryCursor {
  cursorCreatedAt?: string;
  cursorId?: number;
  size?: number;
}

export const PARENT_CREDIT_HISTORY_PAGE_SIZE = 30;

export const getParentMe = () =>
  apiFetchJson<ApiResponse<ParentMeData>>('/parents/me');

export const getParentChildHome = (childId: number) =>
  apiFetchJson<ApiResponse<ParentChildHomeData>>(`/parents/children/${childId}`);

export const getParentChildLoanRate = (childId: number) =>
  apiFetchJson<ApiResponse<ParentChildLoanRateData>>(`/parents/children/${childId}/loans/rate`);

export const getParentChildLoans = (childId: number) =>
  apiFetchJson<ApiResponse<ParentChildLoansData>>(`/parents/children/${childId}/loans`);

export const approveParentChildLoan = async (childId: number, userLoanId: number) => {
  const response = await apiFetch(`/parents/children/${childId}/loans/approve`, {
    method: 'POST',
    body: { userLoanId },
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

export const updateParentChildLoanRate = async (childId: number, loanRate: number) => {
  const response = await apiFetch(`/parents/children/${childId}/loans/rate`, {
    method: 'PATCH',
    body: { loanRate },
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

export const searchParentChildMoney = (childId: number, payload: ParentMoneySearchPayload) =>
  apiFetchJson<ApiResponse<ParentMoneySearchData>>(`/parents/children/${childId}/money/search`, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  });

export const getParentChildAllowance = (childId: number) =>
  apiFetchJson<ApiResponse<ParentChildAllowanceData>>(`/parents/children/${childId}/money`);

export const getParentChildGranary = (childId: number) =>
  apiFetchJson<ApiResponse<ParentChildGranaryData>>(`/parents/children/${childId}/granary`);

export const updateParentChildAllowance = async (
  childId: number,
  payload: ParentChildAllowanceData
) => {
  const response = await apiFetch(`/parents/children/${childId}/money`, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

export const getParentChildCreditHistories = ({
  childId,
  cursorCreatedAt,
  cursorId,
  size = PARENT_CREDIT_HISTORY_PAGE_SIZE,
}: ParentCreditHistoryCursor & { childId: number }) => {
  const searchParams = new URLSearchParams();
  searchParams.set('size', String(size));

  if (cursorCreatedAt) {
    searchParams.set('cursorCreatedAt', cursorCreatedAt);
  }

  if (typeof cursorId === 'number') {
    searchParams.set('cursorId', String(cursorId));
  }

  return apiFetchJson<ApiResponse<ParentCreditHistoryData>>(
    `/parents/children/${childId}/credit?${searchParams.toString()}`
  );
};

export const searchParentChildLoanHistory = (
  childId: number,
  userLoanId: number,
  payload: ParentLoanHistorySearchPayload
) =>
  apiFetchJson<ApiResponse<ParentLoanHistoryData>>(
    `/parents/children/${childId}/loans/${userLoanId}/search`,
    {
      method: 'POST',
      body: payload as unknown as Record<string, unknown>,
    }
  );

export const createParentGranaryReward = async (
  childId: number,
  payload: ParentGranaryRewardPayload
) => {
  const response = await apiFetch(`/parents/children/${childId}/granary/rewards`, {
    method: 'PUT',
    body: payload as unknown as Record<string, unknown>,
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

export const deleteParentGranaryReward = async (
  childId: number,
  payload: ParentGranaryRewardDeletePayload
) => {
  const response = await apiFetch(`/parents/children/${childId}/granary/rewards`, {
    method: 'DELETE',
    body: payload as unknown as Record<string, unknown>,
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

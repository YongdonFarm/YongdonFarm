import { apiFetchJson } from '@/api/client.ts';
import type { ApiResponse } from '@/api/types.ts';

export type AccountHistoryTransactionType = 'ALL' | 'DEPOSIT' | 'WITHDRAW';
export type AccountHistorySort = 'LATEST' | 'OLDEST';

export interface AccountHistorySearchRequest {
  dateFrom: string;
  dateTo: string;
  type: AccountHistoryTransactionType;
  sort: AccountHistorySort;
}

export interface AccountTransaction {
  transactionId: number;
  tradeAt: string;
  amount: number;
  balance: number;
  description?: string;
}

export interface AccountHistorySearchData {
  accountNumber: string;
  transactions: AccountTransaction[];
}

export interface LoanTransaction {
  transactionId: number;
  tradeAt: string;
  amount: number;
  balance: number;
}

export interface LoanHistoryData {
  loan: {
    loanId: number;
    name: string;
    remainingAmount: number;
    totalAmount: number;
  };
  transactions: LoanTransaction[];
}

const createSearchBody = (payload: AccountHistorySearchRequest) => ({
  dateFrom: payload.dateFrom,
  dateTo: payload.dateTo,
  type: payload.type,
  sort: payload.sort,
});

export const searchDemandDepositTransactions = (payload: AccountHistorySearchRequest) =>
  apiFetchJson<ApiResponse<AccountHistorySearchData>>('/demandeposit/transactions/search', {
    method: 'POST',
    body: createSearchBody(payload),
  });

export const searchDepositTransactions = (
  depositId: number
) =>
  apiFetchJson<ApiResponse<AccountHistorySearchData>>(
    `/deposits/${depositId}/transactions/search`,
    {
      method: 'GET'
    }
  );

export const searchSavingTransactions = (
  savingId: number,
  payload: AccountHistorySearchRequest
) =>
  apiFetchJson<ApiResponse<AccountHistorySearchData>>(
    `/savings/${savingId}/transactions/search`,
    {
      method: 'POST',
      body: createSearchBody(payload),
    }
  );

export const searchLoanTransactions = (
  userLoanId: number,
  payload: AccountHistorySearchRequest
) =>
  apiFetchJson<ApiResponse<LoanHistoryData>>(
    `/loans/${userLoanId}/transactions/search`,
    {
      method: 'POST',
      body: createSearchBody(payload),
    }
  );

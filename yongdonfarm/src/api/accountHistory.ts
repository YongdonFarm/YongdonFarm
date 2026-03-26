import { apiFetchJson } from '@/api/client';
import type { ApiResponse } from '@/api/types';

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
  description: string;
}

export interface AccountHistorySearchData {
  accountNumber: string;
  transactions: AccountTransaction[];
}

export const searchDemandDepositTransactions = (payload: AccountHistorySearchRequest) =>
  apiFetchJson<ApiResponse<AccountHistorySearchData>>('/demandeposit/transactions/search', {
    method: 'POST',
    body: {
      dateFrom: payload.dateFrom,
      dateTo: payload.dateTo,
      type: payload.type,
      sort: payload.sort,
    },
  });

export const getDepositTransactions = (depositId: number) =>
  apiFetchJson<ApiResponse<AccountHistorySearchData>>(
    `/deposits/${depositId}/transactions/search`
  );

export const searchSavingTransactions = (
  savingId: number,
  payload: AccountHistorySearchRequest
) =>
  apiFetchJson<ApiResponse<AccountHistorySearchData>>(
    `/savings/${savingId}/transactions/search`,
    {
      method: 'POST',
      body: {
        dateFrom: payload.dateFrom,
        dateTo: payload.dateTo,
        type: payload.type,
        sort: payload.sort,
      },
    }
  );

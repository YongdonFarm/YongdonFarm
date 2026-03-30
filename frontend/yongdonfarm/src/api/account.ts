import { apiFetchJson } from '@/api/client.ts';
import type { ApiResponse } from '@/api/types.ts';

export interface AccountBalanceData {
  accountNumber: string;
  balance: number;
}

export interface AccountHolderNameData {
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
}

export const getAccountBalance = (accountNumber: string) =>
  apiFetchJson<ApiResponse<AccountBalanceData>>('/accounts/balance', {
    method: 'POST',
    body: { accountNumber },
  });

export const getAccountHolderName = (accountNumber: string) =>
  apiFetchJson<ApiResponse<AccountHolderNameData>>('/accounts/holder-name', {
    method: 'POST',
    body: { accountNumber },
  });

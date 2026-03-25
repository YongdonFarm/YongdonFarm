import { apiFetchJson } from '@/api/client';
import type { ApiResponse } from '@/api/types';

export interface LoanRepaymentInfo {
  withdrawalAccountNumber: string;
  depositAccountNumber: string;
  balance: number;
  loanBalance: number;
}

export const getLoanRepaymentInfo = (userLoanId: string) =>
  apiFetchJson<ApiResponse<LoanRepaymentInfo>>(`/loans/${userLoanId}`, {
    method: 'POST',
  });

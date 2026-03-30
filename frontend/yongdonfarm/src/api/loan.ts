import { apiFetchJson } from '@/api/client.ts';
import type { ApiResponse } from '@/api/types.ts';

export interface LoanRepaymentInfo {
  withdrawalAccountNumber: string;
  depositAccountNumber: string;
  balance: number;
  loanBalance: number;
}

const normalizeUserLoanId = (userLoanId: string) =>
  userLoanId.startsWith('loan-') ? userLoanId.slice(5) : userLoanId;

export const getLoanRepaymentInfo = (userLoanId: string) =>
  apiFetchJson<ApiResponse<LoanRepaymentInfo>>(
    `/loans/${normalizeUserLoanId(userLoanId)}`,
    {
      method: 'GET',
    }
  );

import type { ApiResponse } from '@/api/types';

export interface LoanApplicationPayload {
  loanName: string;
  amount: number;
  signatureImageUrl: string;
}

export interface LoanApplicationResult {
  loanId: string;
}

export const applyLoanApplication = async (
  payload: LoanApplicationPayload
): Promise<ApiResponse<LoanApplicationResult>> => {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        statusCode: 200,
        message: 'OK',
        data: {
          loanId: `loan-${payload.loanName}-${payload.amount}`,
        },
      });
    }, 300);
  });
};

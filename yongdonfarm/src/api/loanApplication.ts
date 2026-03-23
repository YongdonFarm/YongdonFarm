export interface LoanApplicationPayload {
  loanName: string;
  amount: number;
  signatureImageUrl: string;
}

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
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

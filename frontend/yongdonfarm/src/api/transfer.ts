import { apiFetch } from '@/api/client.ts';
import type { ApiEmptyResponse } from '@/api/types.ts';

export interface TransferRequest {
  withdrawalAccountNumber: string;
  depositAccountNumber: string;
  amount: number;
  withdrawalMemo: string;
  depositMemo: string;
}

export interface LoanRepaymentTransferRequest {
  withdrawalAccountNumber: string;
  depositAccountNumber: string;
  amount: number;
}

const normalizeUserLoanId = (userLoanId: string) => {
  const normalizedValue = userLoanId.trim();
  const matchedId = normalizedValue.match(/(?:^loan-)?(\d+)$/);

  if (!matchedId) {
    return normalizedValue;
  }

  return matchedId[1];
};

export const submitTransfer = async (payload: TransferRequest): Promise<ApiEmptyResponse> => {
  const response = await apiFetch('/transfers', {
    method: 'POST',
    body: {
      withdrawalAccountNumber: payload.withdrawalAccountNumber,
      depositAccountNumber: payload.depositAccountNumber,
      amount: payload.amount,
      withdrawalMemo: payload.withdrawalMemo,
      depositMemo: payload.depositMemo,
    },
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

export const submitLoanRepaymentTransfer = async (
  userLoanId: string,
  payload: LoanRepaymentTransferRequest
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/transfers/${normalizeUserLoanId(userLoanId)}/loans`, {
    method: 'POST',
    body: {
      withdrawalAccountNumber: payload.withdrawalAccountNumber,
      depositAccountNumber: payload.depositAccountNumber,
      amount: payload.amount,
    },
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

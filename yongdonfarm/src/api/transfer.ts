import { apiFetch } from '@/api/client';
import type { ApiEmptyResponse } from '@/api/types';

export interface TransferRequest {
  withdrawalAccountNumber: string;
  depositAccountNumber: string;
  amount: number;
  withdrawalMemo: string;
  depositMemo: string;
}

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
  payload: TransferRequest
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/transfers/${userLoanId}/loans`, {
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

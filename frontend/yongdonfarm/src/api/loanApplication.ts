import { apiFetch } from '@/api/client.ts';
import type { ApiEmptyResponse } from '@/api/types.ts';

export interface LoanApplicationPayload {
  name: string;
  principalAmount: number;
  signImageUrl: string;
}

export const applyLoanApplication = async (
  payload: LoanApplicationPayload
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch('/loans', {
    method: 'POST',
    body: {
      name: payload.name,
      principalAmount: payload.principalAmount,
      signImageUrl: payload.signImageUrl,
    },
  });

  return response.json() as Promise<ApiEmptyResponse>;
};

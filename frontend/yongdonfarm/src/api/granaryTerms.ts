import { apiFetchJson } from '@/api/client.ts';
import type { ApiResponse } from '@/api/types.ts';

export interface GranaryTermsData {
  terms: string;
  startDate: string;
  signImageUrl: string;
}

export const getDepositTerms = (depositId: number) =>
  apiFetchJson<ApiResponse<GranaryTermsData>>(`/deposits/terms/${depositId}`);

export const getSavingTerms = (savingId: number) =>
  apiFetchJson<ApiResponse<GranaryTermsData>>(`/savings/terms/${savingId}`);

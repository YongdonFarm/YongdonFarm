import { apiFetchJson } from '@/api/client.ts'
import type { ApiEmptyResponse, ApiResponse } from '@/api/types.ts'

const PAGE_SIZE = 4

export interface BankProductListItem {
  productId: number
  name: string
  content: string
  minAmount: number
  maxAmount: number
  period: number
  rate: number
  minCreditScore: number
  available: boolean
}

export interface BankProductListData {
  totalCount: number | string
  currentCount: number | string
  hasNext: boolean
  nextCursor?: string | null
  productList: BankProductListItem[]
}

export interface BankProductDetailData {
  productId: number
  name: string
  description: string
  rate: number
  period: number
  minAmount: number
  maxAmount: number
  depositFeat: string
  minCreditScore: number
  content: string
  interestMethodDescription: string
  increase: number
}

export interface BankProductTermsData {
  productId: number
  terms: string
}

export interface BankProductSignupPayload {
  productId: number
  initialAmount: number
  signImageUrl: string
}

export interface LoanRateData {
  rate: number
}

export interface BankProductRouteMeta {
  category: 'deposit' | 'saving'
  productId: number
}

const createListQuery = (cursor?: string) =>
  typeof cursor === 'string' && cursor.length > 0
    ? `?cursor=${encodeURIComponent(cursor)}&size=${PAGE_SIZE}`
    : `?size=${PAGE_SIZE}`

export const parseBankProductRouteId = (routeProductId: string): BankProductRouteMeta | null => {
  const matched = routeProductId.match(/^(deposit|saving)-offer-(\d+)$/)

  if (!matched) {
    return null
  }

  return {
    category: matched[1] as 'deposit' | 'saving',
    productId: Number(matched[2]),
  }
}

export const getDepositProducts = async (cursor?: string): Promise<ApiResponse<BankProductListData>> =>
  apiFetchJson<ApiResponse<BankProductListData>>(`/deposits${createListQuery(cursor)}`)

export const getSavingProducts = async (cursor?: string): Promise<ApiResponse<BankProductListData>> =>
  apiFetchJson<ApiResponse<BankProductListData>>(`/savings${createListQuery(cursor)}`)

export const getDepositProductDetail = async (
  productId: number
): Promise<ApiResponse<BankProductDetailData>> =>
  apiFetchJson<ApiResponse<BankProductDetailData>>(`/deposits/products/${productId}`)

export const getSavingProductDetail = async (
  productId: number
): Promise<ApiResponse<BankProductDetailData>> =>
  apiFetchJson<ApiResponse<BankProductDetailData>>(`/savings/products/${productId}`)

export const getDepositProductTerms = async (
  productId: number
): Promise<ApiResponse<BankProductTermsData>> =>
  apiFetchJson<ApiResponse<BankProductTermsData>>(`/deposits/products/${productId}/terms`)

export const getSavingProductTerms = async (
  productId: number
): Promise<ApiResponse<BankProductTermsData>> =>
  apiFetchJson<ApiResponse<BankProductTermsData>>(`/savings/products/${productId}/terms`)

export const createDepositAccount = async (
  payload: BankProductSignupPayload
): Promise<ApiResponse<null> | { statusCode: number; message: string }> =>
  apiFetchJson<ApiResponse<null>>('/deposits', {
    method: 'POST',
    body: {
      productId: payload.productId,
      initialAmount: payload.initialAmount,
      signImageUrl: payload.signImageUrl,
    },
  })

export const createSavingAccount = async (
  payload: BankProductSignupPayload
): Promise<ApiResponse<null> | { statusCode: number; message: string }> =>
  apiFetchJson<ApiResponse<null>>('/savings', {
    method: 'POST',
    body: {
      productId: payload.productId,
      initialAmount: payload.initialAmount,
      signImageUrl: payload.signImageUrl,
    },
  })

export const getLoanRate = async (): Promise<ApiResponse<LoanRateData>> =>
  apiFetchJson<ApiResponse<LoanRateData>>('/loans/interestrate')

export const terminateDepositAccount = (productId: number) =>
  apiFetchJson<ApiEmptyResponse>('/deposits/terminate', {
    method: 'POST',
    body: {
      productId,
    },
  })

export const terminateSavingAccount = (productId: number) =>
  apiFetchJson<ApiEmptyResponse>('/savings/terminate', {
    method: 'POST',
    body: {
      productId,
    },
  })

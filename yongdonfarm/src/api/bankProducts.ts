import { apiFetchJson } from '@/api/client'
import type { ApiResponse } from '@/api/types'

const PAGE_SIZE = 4

export interface BankProductListItem {
  productId: number
  name: string
  content: string
  minAmount: number
  maxAmount: number
  period: number
  rate: number
}

export interface BankProductListData {
  totalCount: number
  currentCount: number
  hasNext: boolean
  productList: BankProductListItem[]
}

interface LoanRateData {
  loanRate: number
}

const createListQuery = (cursor: number) => `?cursor=${cursor}&size=${PAGE_SIZE}`

export const getDepositProducts = async (cursor: number): Promise<ApiResponse<BankProductListData>> =>
  apiFetchJson<ApiResponse<BankProductListData>>(`/deposits${createListQuery(cursor)}`)

export const getSavingProducts = async (cursor: number): Promise<ApiResponse<BankProductListData>> =>
  apiFetchJson<ApiResponse<BankProductListData>>(`/savings${createListQuery(cursor)}`)

export const getLoanRate = async (): Promise<ApiResponse<LoanRateData>> =>
  apiFetchJson<ApiResponse<LoanRateData>>('/loans/interestrate')

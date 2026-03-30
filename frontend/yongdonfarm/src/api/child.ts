import { API_BASE_URL } from '@/api/config.ts'
import { apiFetchJson } from '@/api/client.ts'
import type { ApiResponse } from '@/api/types.ts'

export interface ChildHomeData {
  nickname: string
  accountNumber: string
  demandDepositAmount: number
  loanAmount: number
  creditScore: number
  aiChat: string
  aiChatGeneratedAt: string
  aiChatStatus: string
  shouldConnectSse: boolean
}

export const getChildHome = async (): Promise<ApiResponse<ChildHomeData>> =>
  apiFetchJson<ApiResponse<ChildHomeData>>('/child')

export interface ChildAssetDeposit {
  productId: number
  accountNumber: string
  name: string
  reward: string | null
  balance: number
  interestRate: number
}

export interface ChildAssetSaving {
  productId: number
  accountNumber: string
  name: string
  reward: string | null
  balance: number
  interestRate: number
}

export interface ChildAssetActiveLoan {
  userLoanId: number
  name: string
  loanDate: string
  remainingAmount: number
}

export interface ChildAssetPendingLoan {
  userLoanId: number
  name: string
  loanAmount: number
  requestedAt: string
}

export interface ChildAssetsData {
  deposits: ChildAssetDeposit[]
  savings: ChildAssetSaving[]
  loans: {
    active: ChildAssetActiveLoan[]
    pending: ChildAssetPendingLoan[]
  }
}

export const getChildAssets = async (): Promise<ApiResponse<ChildAssetsData>> =>
  apiFetchJson<ApiResponse<ChildAssetsData>>('/users/assets')

export interface ChildAiChatStreamPayload {
  fullContent?: string
  generatedAt?: string
  content?: string
  message?: string
}

export const createChildAiChatEventSource = () =>
  new EventSource(`${API_BASE_URL}/ai-chat/stream`, {
    withCredentials: true,
  })

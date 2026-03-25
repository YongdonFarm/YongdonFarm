import { apiFetchJson } from '@/api/client'
import type { ApiResponse } from '@/api/types'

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

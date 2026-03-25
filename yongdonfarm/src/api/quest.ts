import { apiFetchJson } from '@/api/client'
import type { ApiResponse } from '@/api/types'

export type ApiQuestStatus = 'WAIT' | 'ACTIVE' | 'REQUEST' | 'COMPLETE'

export interface QuestResponseItem {
  questId: number
  title: string
  content: string
  category: string
  reward: number
  completedTime?: string
  review?: number
}

export interface QuestResponseData {
  reviewScore: number
  quests: QuestResponseItem[]
}

export const getQuests = async (status: ApiQuestStatus): Promise<ApiResponse<QuestResponseData>> =>
  apiFetchJson<ApiResponse<QuestResponseData>>(`/quests?status=${status}`)

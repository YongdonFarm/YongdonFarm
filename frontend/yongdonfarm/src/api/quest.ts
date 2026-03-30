import { apiFetch, apiFetchJson } from '@/api/client.ts'
import type { ApiEmptyResponse, ApiResponse } from '@/api/types.ts'

export type ApiQuestStatus = 'WAIT' | 'ACTIVE' | 'REQUEST' | 'COMPLETE'

export interface ParentQuestItem {
  childQuestId: number
  title: string
  content: string
  category: string
  reward: number
  completedTime?: string
  review?: number
}

export interface ParentQuestListData {
  reviewScore: number
  quests: ParentQuestItem[]
}

export interface CreateParentQuestPayload {
  title: string
  category: string
  content: string
  reward: number
}

export interface CreateParentQuestFromTemplatePayload {
  content: string
  reward: number
}

export interface ParentQuestDetailData {
  title: string
  category: string
  content: string
  reward: number
}

export interface ParentQuestSummaryItem {
  childQuestId?: number
  parentQuestId?: number
  name: string
  content: string
  reward: number
}

export interface ParentQuestSummaryData {
  childReviewScore: number
  childRequestQuest: ParentQuestSummaryItem[]
  parentMakeQuestTemplate: ParentQuestSummaryItem[]
  childActiveQuest: ParentQuestSummaryItem[]
  childUnActiveQuest: ParentQuestSummaryItem[]
}

export interface ParentQuestTemplateItem {
  questId: number
  name: string
  category: string
  reward: number
}

export interface ParentQuestTemplateListData {
  questTemplates: ParentQuestTemplateItem[]
}

export interface CreatedParentQuestData {
  parentQuestId: number
  childId: number
  questId: number
  name: string
  content: string
  category: string
  reward: number
}

export interface ParentIssueImageItem {
  profileImageUrl: string
}

export interface ParentIssueDetailData {
  title: string
  reward: number
  completeDate: string
  questImages: ParentIssueImageItem[]
}

export interface SubmitParentIssueReviewPayload {
  review: number
}

export interface UpdateChildQuestStatusPayload {
  status: Extract<ApiQuestStatus, 'WAIT' | 'ACTIVE'>
}

export interface SubmitChildQuestReviewPayload {
  imageUrls: string[]
}

export const getQuests = async (status: ApiQuestStatus): Promise<ApiResponse<ParentQuestListData>> => {
  const searchParams = new URLSearchParams({ status })

  return apiFetchJson<ApiResponse<ParentQuestListData>>(
    `/children/parent-quests?${searchParams.toString()}`,
  )
}

export const createParentQuest = async (
  childId: number,
  payload: CreateParentQuestPayload,
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/parents/${childId}/quest/create`, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const updateParentQuest = async (
  parentQuestId: number,
  payload: CreateParentQuestPayload,
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/parents/quest/${parentQuestId}`, {
    method: 'PUT',
    body: payload as unknown as Record<string, unknown>,
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const deleteParentQuest = async (parentQuestId: number): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/parents/quest/${parentQuestId}`, {
    method: 'DELETE',
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const deleteIssuedQuest = async (childQuestId: number): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/parents/issue/${childQuestId}`, {
    method: 'DELETE',
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const createParentQuestFromTemplate = async (
  childId: number,
  questId: number,
  payload: CreateParentQuestFromTemplatePayload,
): Promise<ApiResponse<CreatedParentQuestData>> => {
  const response = await apiFetch(`/parents/children/${childId}/quest-templates/${questId}`, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  })

  return response.json() as Promise<ApiResponse<CreatedParentQuestData>>
}

export const getParentQuestDetail = async (
  parentQuestId: number,
): Promise<ApiResponse<ParentQuestDetailData>> =>
  apiFetchJson<ApiResponse<ParentQuestDetailData>>(`/parents/quest/${parentQuestId}`)

export const getParentQuestSummary = async (
  childId: number,
  category: string,
): Promise<ApiResponse<ParentQuestSummaryData>> => {
  const searchParams = new URLSearchParams({ category })

  return apiFetchJson<ApiResponse<ParentQuestSummaryData>>(
    `/parents/children/${childId}/quest?${searchParams.toString()}`,
  )
}

export const getParentQuestTemplates = async (
  category: string,
): Promise<ApiResponse<ParentQuestTemplateListData>> => {
  const searchParams = new URLSearchParams({ category })

  return apiFetchJson<ApiResponse<ParentQuestTemplateListData>>(
    `/parents/quest-templates?${searchParams.toString()}`,
  )
}

export const getParentIssueDetail = async (
  childQuestId: number,
): Promise<ApiResponse<ParentIssueDetailData>> =>
  apiFetchJson<ApiResponse<ParentIssueDetailData>>(`/parents/issue/${childQuestId}`)

export const submitParentIssueReview = async (
  childQuestId: number,
  payload: SubmitParentIssueReviewPayload,
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/parents/issue/${childQuestId}/review`, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const issueParentQuest = async (parentQuestId: number): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/parents/quest/${parentQuestId}/issue`, {
    method: 'POST',
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const updateChildQuestStatus = async (
  childQuestId: number,
  payload: UpdateChildQuestStatusPayload,
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/children/quest/${childQuestId}`, {
    method: 'PATCH',
    body: payload as unknown as Record<string, unknown>,
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export const submitChildQuestReview = async (
  childQuestId: number,
  payload: SubmitChildQuestReviewPayload,
): Promise<ApiEmptyResponse> => {
  const response = await apiFetch(`/children/quest/${childQuestId}/review`, {
    method: 'POST',
    body: payload as unknown as Record<string, unknown>,
  })

  return response.json() as Promise<ApiEmptyResponse>
}

export type ProgressStatus = 'O' | '△' | 'X'

export interface Member {
  id: string
  name: string
  nickname: string
  avatarUrl?: string | null
}

export interface Chapter {
  id: string
  week: number
  part: number
  partLabel: string
  title: string
  order: number
}

export interface ProgressLog {
  memberId: string
  chapterId: string
  status: ProgressStatus
  updatedAt: string
}

export interface MeetupRound {
  round: number
  date: string // ISO date, e.g. '2026-07-22'
  time: string // e.g. '14:00'
  weekRange: string
  weeks: number[]
  partRange: string
  project: string
  agendaFocus: string
}

export interface Submission {
  id: string
  memberId: string
  meetupRound: number
  githubUrl?: string | null
  demoUrl?: string | null
  description?: string | null
  createdAt: string
}

export interface AgendaItem {
  id: string
  meetupRound: number
  title: string
  content?: string | null
  isAiGenerated: boolean
  upvotes: number
  createdAt: string
}

export interface AiAgendaCard {
  type: 'discussion' | 'tip' | 'demo-guide'
  title: string
  content: string
}

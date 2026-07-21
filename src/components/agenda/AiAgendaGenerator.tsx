import { useState } from 'react'
import { Bot, Loader2, TriangleAlert } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { generateAiAgenda, isGeminiConfigured } from '@/lib/gemini'
import type { useAgendaBoard } from '@/hooks/useAgendaBoard'
import type { useProgressLogs } from '@/hooks/useProgressLogs'
import type { MeetupRound } from '@/types'

export function AiAgendaGenerator({
  meetup,
  progress,
  board,
}: {
  meetup: MeetupRound
  progress: ReturnType<typeof useProgressLogs>
  board: ReturnType<typeof useAgendaBoard>
}) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setError(null)
    setIsGenerating(true)
    try {
      const cards = await generateAiAgenda({
        meetup,
        overallCompletionRate: progress.overallCompletionRate,
        weakestParts: progress.partStats,
      })
      board.replaceWithAiAgenda(cards)
    } catch (e) {
      setError(e instanceof Error ? e.message : '아젠다 생성 중 오류가 발생했습니다.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary">
            <Bot className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">스터디 진도 맞춤 AI 아젠다 업데이트</p>
            <p className="text-xs text-muted-foreground">
              8인 평균 진도율과 미완료/진행중 비율이 높은 파트를 분석해 이번 모임 아젠다를 새로 생성합니다.
            </p>
          </div>
        </div>
        <Button onClick={handleClick} disabled={isGenerating} className="gap-1.5 whitespace-nowrap">
          {isGenerating ? <Loader2 className="size-4 animate-spin" /> : <Bot className="size-4" />}
          AI 아젠다 추천받기
        </Button>
      </div>

      {!isGeminiConfigured && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <TriangleAlert className="size-3.5" />
          .env.local에 VITE_GEMINI_API_KEY를 설정하면 실제 Gemini API 호출이 활성화됩니다.
        </p>
      )}

      {error && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-destructive">
          <TriangleAlert className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'

import { fetchAllProgressLogs, upsertProgressLog } from '@/lib/repositories/progress'
import { isSupabaseConfigured } from '@/lib/supabase'
import { MEMBERS } from '@/data/members'
import { CURRICULUM, getChaptersByWeek } from '@/data/curriculum'
import type { ProgressStatus } from '@/types'

const STATUS_CYCLE: ProgressStatus[] = ['X', 'O', '△']

function nextStatus(current: ProgressStatus): ProgressStatus {
  const idx = STATUS_CYCLE.indexOf(current)
  return STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length]
}

export function makeKey(memberId: string, chapterId: string) {
  return `${memberId}:${chapterId}`
}

/**
 * member x chapter 진도 상태를 관리한다. Supabase가 설정되어 있으면 DB에서
 * 로드/동기화하고, 미설정 시(로컬 개발) in-memory 기본값(X)으로 동작한다.
 * Instant Feedback: 클릭 즉시 로컬 상태를 갱신하고, 실패 시에만 되돌린다.
 */
export function useProgressLogs() {
  const [statusMap, setStatusMap] = useState<Record<string, ProgressStatus>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      try {
        const logs = await fetchAllProgressLogs()
        if (cancelled) return
        const map: Record<string, ProgressStatus> = {}
        for (const log of logs) {
          map[makeKey(log.memberId, log.chapterId)] = log.status
        }
        setStatusMap(map)
      } catch (err) {
        console.error('progress_logs 조회 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const getStatus = useCallback(
    (memberId: string, chapterId: string): ProgressStatus =>
      statusMap[makeKey(memberId, chapterId)] ?? 'X',
    [statusMap]
  )

  const toggleStatus = useCallback(
    (memberId: string, chapterId: string) => {
      const key = makeKey(memberId, chapterId)
      const current = statusMap[key] ?? 'X'
      const updated = nextStatus(current)

      setStatusMap((prev) => ({ ...prev, [key]: updated }))

      if (isSupabaseConfigured) {
        upsertProgressLog(memberId, chapterId, updated).catch((err) => {
          console.error('progress_log 저장 실패 - member_id가 Supabase members 테이블과 일치하는지 확인하세요.', err)
          setStatusMap((prev) => ({ ...prev, [key]: current }))
        })
      }
    },
    [statusMap]
  )

  const memberCompletionRate = useCallback(
    (memberId: string): number => {
      if (CURRICULUM.length === 0) return 0
      const score = CURRICULUM.reduce((sum, chapter) => {
        const status = getStatus(memberId, chapter.id)
        if (status === 'O') return sum + 1
        if (status === '△') return sum + 0.5
        return sum
      }, 0)
      return Math.round((score / CURRICULUM.length) * 100)
    },
    [getStatus]
  )

  const memberWeekCompletionRate = useCallback(
    (memberId: string, week: number): number => {
      const chapters = getChaptersByWeek(week)
      if (chapters.length === 0) return 0
      const score = chapters.reduce((sum, chapter) => {
        const status = getStatus(memberId, chapter.id)
        if (status === 'O') return sum + 1
        if (status === '△') return sum + 0.5
        return sum
      }, 0)
      return Math.round((score / chapters.length) * 100)
    },
    [getStatus]
  )

  const overallCompletionRate = useMemo(() => {
    if (MEMBERS.length === 0) return 0
    const total = MEMBERS.reduce((sum, member) => sum + memberCompletionRate(member.id), 0)
    return Math.round(total / MEMBERS.length)
  }, [memberCompletionRate])

  /**
   * Part별 O/△/X 분포. AI 아젠다 생성기가 "미완료/진행중 비율이 가장 높은 파트"를
   * 골라내는 데 사용한다.
   */
  const partStats = useMemo(() => {
    const parts = new Map<number, { part: number; partLabel: string; O: number; delta: number; X: number; total: number }>()

    for (const chapter of CURRICULUM) {
      const entry = parts.get(chapter.part) ?? {
        part: chapter.part,
        partLabel: chapter.partLabel,
        O: 0,
        delta: 0,
        X: 0,
        total: 0,
      }

      for (const member of MEMBERS) {
        const status = getStatus(member.id, chapter.id)
        entry.total += 1
        if (status === 'O') entry.O += 1
        else if (status === '△') entry.delta += 1
        else entry.X += 1
      }

      parts.set(chapter.part, entry)
    }

    return Array.from(parts.values())
      .map((p) => ({ ...p, incompleteRatio: (p.delta + p.X) / p.total }))
      .sort((a, b) => b.incompleteRatio - a.incompleteRatio)
  }, [getStatus])

  return {
    loading,
    getStatus,
    toggleStatus,
    memberCompletionRate,
    memberWeekCompletionRate,
    overallCompletionRate,
    partStats,
  }
}

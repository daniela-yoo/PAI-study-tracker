import { useCallback, useEffect, useState } from 'react'

import { createSubmission, fetchSubmissions } from '@/lib/repositories/submissions'
import { isSupabaseConfigured } from '@/lib/supabase'
import type { Submission } from '@/types'

export function useSubmissions(meetupRound: number) {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchSubmissions(meetupRound)
      .then((data) => {
        if (!cancelled) setSubmissions(data)
      })
      .catch((err) => {
        console.error('submissions 조회 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [meetupRound])

  const addSubmission = useCallback(
    async (input: { memberId: string; githubUrl?: string; demoUrl?: string; description?: string }) => {
      const optimistic: Submission = {
        id: crypto.randomUUID(),
        memberId: input.memberId,
        meetupRound,
        githubUrl: input.githubUrl,
        demoUrl: input.demoUrl,
        description: input.description,
        createdAt: new Date().toISOString(),
      }
      setSubmissions((prev) => [optimistic, ...prev])

      if (isSupabaseConfigured) {
        try {
          await createSubmission({ ...input, meetupRound })
        } catch (err) {
          console.error('submission 저장 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
        }
      }
    },
    [meetupRound]
  )

  return { submissions, loading, addSubmission }
}

import { useCallback, useEffect, useState } from 'react'

import { createAgendaItem, fetchAgendas, upvoteAgendaItem } from '@/lib/repositories/agendas'
import { isSupabaseConfigured } from '@/lib/supabase'
import type { AgendaItem } from '@/types'

export function useAgendaBoard(meetupRound: number) {
  const [items, setItems] = useState<AgendaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchAgendas(meetupRound)
      .then((data) => {
        if (!cancelled) setItems(data)
      })
      .catch((err) => {
        console.error('agendas 조회 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [meetupRound])

  const addItem = useCallback(
    async (input: { title: string; content?: string; isAiGenerated?: boolean }) => {
      const optimistic: AgendaItem = {
        id: crypto.randomUUID(),
        meetupRound,
        title: input.title,
        content: input.content,
        isAiGenerated: input.isAiGenerated ?? false,
        upvotes: 0,
        createdAt: new Date().toISOString(),
      }
      setItems((prev) => [optimistic, ...prev])

      if (isSupabaseConfigured) {
        try {
          await createAgendaItem({ ...input, meetupRound })
        } catch (err) {
          console.error('agenda 저장 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
        }
      }
    },
    [meetupRound]
  )

  const replaceWithAiAgenda = useCallback(
    (cards: { title: string; content: string }[]) => {
      const generated: AgendaItem[] = cards.map((card) => ({
        id: crypto.randomUUID(),
        meetupRound,
        title: card.title,
        content: card.content,
        isAiGenerated: true,
        upvotes: 0,
        createdAt: new Date().toISOString(),
      }))
      setItems((prev) => [...generated, ...prev.filter((item) => !item.isAiGenerated)])

      if (isSupabaseConfigured) {
        for (const card of cards) {
          createAgendaItem({ meetupRound, title: card.title, content: card.content, isAiGenerated: true }).catch(
            (err) => console.error('AI agenda 저장 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
          )
        }
      }
    },
    [meetupRound]
  )

  const upvote = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id)
      if (target && isSupabaseConfigured) {
        upvoteAgendaItem(id, target.upvotes).catch((err) =>
          console.error('upvote 저장 실패 - supabase/schema.sql이 적용되었는지 확인하세요.', err)
        )
      }
      return prev
        .map((item) => (item.id === id ? { ...item, upvotes: item.upvotes + 1 } : item))
        .sort((a, b) => b.upvotes - a.upvotes)
    })
  }, [])

  return { items, loading, addItem, upvote, replaceWithAiAgenda }
}

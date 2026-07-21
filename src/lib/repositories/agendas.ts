import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { AgendaItem } from '@/types'

export async function fetchAgendas(meetupRound?: number): Promise<AgendaItem[]> {
  if (!isSupabaseConfigured) return []

  let query = supabase.from('agendas').select('*').order('upvotes', { ascending: false })
  if (meetupRound !== undefined) query = query.eq('meetup_round', meetupRound)

  const { data, error } = await query
  if (error) throw error

  return (data ?? []).map((row) => ({
    id: row.id,
    meetupRound: row.meetup_round,
    title: row.title,
    content: row.content,
    isAiGenerated: row.is_ai_generated,
    upvotes: row.upvotes,
    createdAt: row.created_at,
  }))
}

export async function createAgendaItem(input: {
  meetupRound: number
  title: string
  content?: string
  isAiGenerated?: boolean
}): Promise<void> {
  if (!isSupabaseConfigured) return

  const { error } = await supabase.from('agendas').insert({
    meetup_round: input.meetupRound,
    title: input.title,
    content: input.content || null,
    is_ai_generated: input.isAiGenerated ?? false,
  })

  if (error) throw error
}

export async function upvoteAgendaItem(id: string, currentUpvotes: number): Promise<void> {
  if (!isSupabaseConfigured) return

  const { error } = await supabase
    .from('agendas')
    .update({ upvotes: currentUpvotes + 1 })
    .eq('id', id)

  if (error) throw error
}

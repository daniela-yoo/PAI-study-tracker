import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { Submission } from '@/types'

export async function fetchSubmissions(meetupRound?: number): Promise<Submission[]> {
  if (!isSupabaseConfigured) return []

  let query = supabase.from('submissions').select('*').order('created_at', { ascending: false })
  if (meetupRound !== undefined) query = query.eq('meetup_round', meetupRound)

  const { data, error } = await query
  if (error) throw error

  return (data ?? []).map((row) => ({
    id: row.id,
    memberId: row.member_id,
    meetupRound: row.meetup_round,
    githubUrl: row.github_url,
    demoUrl: row.demo_url,
    description: row.description,
    createdAt: row.created_at,
  }))
}

export async function createSubmission(input: {
  memberId: string
  meetupRound: number
  githubUrl?: string
  demoUrl?: string
  description?: string
}): Promise<void> {
  if (!isSupabaseConfigured) return

  const { error } = await supabase.from('submissions').insert({
    member_id: input.memberId,
    meetup_round: input.meetupRound,
    github_url: input.githubUrl || null,
    demo_url: input.demoUrl || null,
    description: input.description || null,
  })

  if (error) throw error
}

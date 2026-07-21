import { useState } from 'react'

import { MeetupTimeline } from '@/components/agenda/MeetupTimeline'
import { SubmissionGallery } from '@/components/agenda/SubmissionGallery'
import { QaBoard } from '@/components/agenda/QaBoard'
import { AiAgendaGenerator } from '@/components/agenda/AiAgendaGenerator'
import { DEFAULT_MEETUP_ROUNDS, getNextMeetup } from '@/data/meetups'
import { useAgendaBoard } from '@/hooks/useAgendaBoard'
import type { useProgressLogs } from '@/hooks/useProgressLogs'

export function StudyAgendaTab({ progress }: { progress: ReturnType<typeof useProgressLogs> }) {
  const [selectedRound, setSelectedRound] = useState(() => getNextMeetup().round.round)
  const meetup = DEFAULT_MEETUP_ROUNDS.find((r) => r.round === selectedRound) ?? DEFAULT_MEETUP_ROUNDS[0]
  const board = useAgendaBoard(selectedRound)

  return (
    <div className="space-y-6">
      <MeetupTimeline selectedRound={selectedRound} onSelect={setSelectedRound} />

      <AiAgendaGenerator meetup={meetup} progress={progress} board={board} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SubmissionGallery meetupRound={selectedRound} />
        <QaBoard board={board} />
      </div>
    </div>
  )
}

import { CalendarClock, Rocket } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { DEFAULT_MEETUP_ROUNDS } from '@/data/meetups'

export function MeetupTimeline({
  selectedRound,
  onSelect,
}: {
  selectedRound: number
  onSelect: (round: number) => void
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {DEFAULT_MEETUP_ROUNDS.map((meetup) => {
        const isActive = meetup.round === selectedRound
        const dateLabel = new Date(`${meetup.date}T00:00:00+09:00`).toLocaleDateString('ko-KR', {
          month: 'long',
          day: 'numeric',
          weekday: 'short',
        })

        return (
          <Card
            key={meetup.round}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(meetup.round)}
            className={cn(
              'cursor-pointer gap-2 py-4 transition-colors hover:border-foreground/30',
              isActive && 'border-foreground/60 ring-1 ring-foreground/20'
            )}
          >
            <CardContent className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <CalendarClock className="size-4 text-muted-foreground" />
                {dateLabel} {meetup.time}
              </div>
              <p className="text-xs font-medium text-muted-foreground">
                {meetup.weekRange} · {meetup.partRange}
              </p>
              <div className="flex items-start gap-1.5">
                <Rocket className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                <p className="text-sm font-medium leading-snug">{meetup.project}</p>
              </div>
              <p className="line-clamp-2 text-xs text-muted-foreground">{meetup.agendaFocus}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

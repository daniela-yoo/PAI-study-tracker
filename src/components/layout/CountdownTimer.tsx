import { CalendarClock } from 'lucide-react'

import { useCountdown } from '@/hooks/useCountdown'
import type { MeetupRound } from '@/types'

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-md bg-secondary px-2.5 py-1.5 min-w-14">
      <span className="text-lg font-semibold tabular-nums leading-none">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] text-muted-foreground leading-none">{label}</span>
    </div>
  )
}

export function CountdownTimer({ meetup }: { meetup: MeetupRound }) {
  const target = new Date(`${meetup.date}T${meetup.time}:00+09:00`)
  const { days, hours, minutes, seconds, isPast } = useCountdown(target)

  const dateLabel = new Date(`${meetup.date}T00:00:00+09:00`).toLocaleDateString('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  })

  return (
    <div className="flex items-center gap-3 rounded-lg border bg-card px-4 py-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CalendarClock className="size-4" />
        <div className="flex flex-col leading-tight">
          <span className="font-medium text-foreground">다음 모임</span>
          <span>
            {dateLabel} {meetup.time}
          </span>
        </div>
      </div>
      <VDivider />
      <div className="flex items-center gap-1.5">
        {isPast ? (
          <span className="px-2 text-sm font-medium text-muted-foreground">모임 진행 중 / 종료</span>
        ) : (
          <>
            <TimeBox value={days} label="일" />
            <TimeBox value={hours} label="시간" />
            <TimeBox value={minutes} label="분" />
            <TimeBox value={seconds} label="초" />
          </>
        )}
      </div>
    </div>
  )
}

function VDivider() {
  return <div className="h-8 w-px bg-border" />
}

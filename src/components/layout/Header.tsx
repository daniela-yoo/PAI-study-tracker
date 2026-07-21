import { GraduationCap } from 'lucide-react'

import { Progress } from '@/components/ui/progress'
import { CountdownTimer } from '@/components/layout/CountdownTimer'
import { getNextMeetup } from '@/data/meetups'

export function Header({ overallCompletionRate }: { overallCompletionRate: number }) {
  const { round: nextMeetup } = getNextMeetup()

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight">PAI Study Tracker</h1>
            <div className="flex items-center gap-2">
              <p className="text-xs text-muted-foreground">스터디원 8인 전체 평균 진행률</p>
              <span className="text-xs font-semibold">{overallCompletionRate}%</span>
            </div>
            <Progress value={overallCompletionRate} className="mt-1 h-1.5 w-40" />
          </div>
        </div>

        <CountdownTimer meetup={nextMeetup} />
      </div>
    </header>
  )
}

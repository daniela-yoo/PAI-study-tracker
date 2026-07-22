import { CURRICULUM, WEEK_INFO } from '@/data/curriculum'
import { MEMBERS } from '@/data/members'
import { cn } from '@/lib/utils'
import type { useProgressLogs } from '@/hooks/useProgressLogs'

function rateCellClass(rate: number) {
  if (rate >= 100) return 'bg-success/15 text-success font-semibold'
  if (rate > 0) return 'bg-warning/10 text-foreground'
  return 'text-muted-foreground'
}

export function WeeklyProgressDashboard({ progress }: { progress: ReturnType<typeof useProgressLogs> }) {
  const { memberWeekCompletionRate, memberCompletionRate } = progress

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-card">
            <th className="min-w-32 border-b px-3 py-2 text-left font-medium text-muted-foreground">주차</th>
            {MEMBERS.map((member) => (
              <th
                key={member.id}
                className="w-20 border-b px-2 py-2 text-center font-medium text-muted-foreground"
              >
                <div className="flex flex-col items-center leading-tight">
                  <span>{member.name}</span>
                  {member.nickname && member.nickname !== member.name && (
                    <span className="text-[10px] font-normal text-muted-foreground/80">{member.nickname}</span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {WEEK_INFO.map(({ week, dateRange }) => (
            <tr key={week} className="border-b last:border-b-0 hover:bg-muted/30">
              <td className="px-3 py-1.5 text-sm">
                {week}주차 <span className="text-xs text-muted-foreground">({dateRange})</span>
              </td>
              {MEMBERS.map((member) => {
                const rate = memberWeekCompletionRate(member.id, week)
                return (
                  <td key={member.id} className={cn('px-2 py-1.5 text-center text-sm', rateCellClass(rate))}>
                    {rate}%
                  </td>
                )
              })}
            </tr>
          ))}
          <tr className="bg-secondary/60">
            <td className="px-3 py-1.5 text-sm font-semibold">종합 (전체 {CURRICULUM.length}일)</td>
            {MEMBERS.map((member) => (
              <td key={member.id} className="px-2 py-1.5 text-center text-sm font-semibold">
                {memberCompletionRate(member.id)}%
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

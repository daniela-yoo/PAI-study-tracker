import { MemberCard } from '@/components/progress/MemberCard'
import { ProgressMatrixTable } from '@/components/progress/ProgressMatrixTable'
import { WeeklyProgressDashboard } from '@/components/progress/WeeklyProgressDashboard'
import { MEMBERS } from '@/data/members'
import type { useProgressLogs } from '@/hooks/useProgressLogs'

export function ProgressTrackerTab({ progress }: { progress: ReturnType<typeof useProgressLogs> }) {
  const { getStatus, toggleStatus, memberCompletionRate, loading } = progress

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {MEMBERS.map((member) => (
          <MemberCard key={member.id} member={member} completionRate={memberCompletionRate(member.id)} />
        ))}
      </div>

      <div>
        <h2 className="mb-2 text-sm font-semibold">주차별 개인 진도율 대시보드</h2>
        {loading ? (
          <p className="text-sm text-muted-foreground">불러오는 중...</p>
        ) : (
          <WeeklyProgressDashboard progress={progress} />
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold">일일 수강 체크 매트릭스</h2>
          <p className="text-xs text-muted-foreground">클릭 시 X → O → △ 순으로 상태가 전환됩니다</p>
        </div>
        {loading ? (
          <p className="text-sm text-muted-foreground">불러오는 중...</p>
        ) : (
          <ProgressMatrixTable getStatus={getStatus} toggleStatus={toggleStatus} />
        )}
      </div>
    </div>
  )
}

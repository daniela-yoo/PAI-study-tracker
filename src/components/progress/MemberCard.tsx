import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import type { Member } from '@/types'

function initials(name: string) {
  return name.slice(0, 1)
}

export function MemberCard({ member, completionRate }: { member: Member; completionRate: number }) {
  return (
    <Card className="gap-3 py-4">
      <CardContent className="flex flex-col items-center gap-2 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
          {initials(member.name)}
        </div>
        <div>
          <p className="text-sm font-medium leading-none">
            {member.name}
            {member.nickname && member.nickname !== member.name && (
              <span className="text-muted-foreground"> ({member.nickname})</span>
            )}
          </p>
        </div>
        <div className="w-full space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>달성률</span>
            <span className="font-semibold text-foreground">{completionRate}%</span>
          </div>
          <Progress value={completionRate} className="h-1.5" />
        </div>
      </CardContent>
    </Card>
  )
}

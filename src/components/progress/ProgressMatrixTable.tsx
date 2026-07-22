import { Fragment } from 'react'

import { StatusToggle } from '@/components/progress/StatusToggle'
import { MEMBERS } from '@/data/members'
import { WEEKS, getChaptersByWeek, getWeekDateRange } from '@/data/curriculum'
import type { ProgressStatus } from '@/types'

interface ProgressMatrixTableProps {
  getStatus: (memberId: string, chapterId: string) => ProgressStatus
  toggleStatus: (memberId: string, chapterId: string) => void
}

export function ProgressMatrixTable({ getStatus, toggleStatus }: ProgressMatrixTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="sticky top-0 z-10 bg-card">
            <th className="min-w-72 border-b px-3 py-2 text-left font-medium text-muted-foreground">
              커리큘럼 (Part / Chapter)
            </th>
            {MEMBERS.map((member) => (
              <th
                key={member.id}
                className="w-16 border-b px-2 py-2 text-center font-medium text-muted-foreground"
              >
                <div className="flex flex-col items-center leading-tight">
                  <span>{member.name}</span>
                  {member.nickname && member.nickname !== member.name && (
                    <span className="text-[10px] font-normal text-muted-foreground/80">
                      {member.nickname}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {WEEKS.map((week) => {
            const chapters = getChaptersByWeek(week)
            return (
              <Fragment key={week}>
                <tr className="bg-secondary/60">
                  <td
                    colSpan={MEMBERS.length + 1}
                    className="px-3 py-1.5 text-xs font-semibold text-foreground"
                  >
                    {week}주차 <span className="font-normal text-muted-foreground">({getWeekDateRange(week)})</span>
                  </td>
                </tr>
                {chapters.map((chapter) => (
                  <tr key={chapter.id} className="border-b last:border-b-0 hover:bg-muted/30">
                    <td className="px-3 py-1.5 text-sm whitespace-nowrap">{chapter.title}</td>
                    {MEMBERS.map((member) => (
                      <td key={member.id} className="px-2 py-1.5 text-center">
                        <StatusToggle
                          status={getStatus(member.id, chapter.id)}
                          onToggle={() => toggleStatus(member.id, chapter.id)}
                          label={`${member.name} - ${chapter.title}`}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

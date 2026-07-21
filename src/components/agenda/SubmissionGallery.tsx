import { useState } from 'react'
import { ExternalLink, FolderGit2, Plus } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { MEMBERS } from '@/data/members'
import { useSubmissions } from '@/hooks/useSubmissions'

function memberName(memberId: string) {
  return MEMBERS.find((m) => m.id === memberId)?.name ?? memberId
}

export function SubmissionGallery({ meetupRound }: { meetupRound: number }) {
  const { submissions, loading, addSubmission } = useSubmissions(meetupRound)
  const [open, setOpen] = useState(false)
  const [memberId, setMemberId] = useState(MEMBERS[0].id)
  const [githubUrl, setGithubUrl] = useState('')
  const [demoUrl, setDemoUrl] = useState('')
  const [description, setDescription] = useState('')

  async function handleSubmit() {
    await addSubmission({ memberId, githubUrl, demoUrl, description })
    setGithubUrl('')
    setDemoUrl('')
    setDescription('')
    setOpen(false)
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold">실전 과제 제출함</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline" className="gap-1.5">
              <Plus className="size-3.5" />
              과제 제출
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{meetupRound}회차 과제 제출</DialogTitle>
              <DialogDescription>Vercel 데모 주소와 GitHub 저장소 링크를 등록하세요.</DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label>제출자</Label>
                <select
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
                >
                  {MEMBERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>GitHub Repository</Label>
                <Input
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                />
              </div>
              <div className="space-y-1.5">
                <Label>Vercel 데모 주소</Label>
                <Input
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="https://your-app.vercel.app"
                />
              </div>
              <div className="space-y-1.5">
                <Label>한 줄 소개</Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="어떤 서비스를 만들었는지 간단히 소개해 주세요"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSubmit}>제출</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">불러오는 중...</p>
      ) : submissions.length === 0 ? (
        <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
          아직 제출된 과제가 없습니다.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {submissions.map((submission) => (
            <Card key={submission.id} className="gap-2 py-4">
              <CardContent className="space-y-2">
                <p className="text-sm font-semibold">{memberName(submission.memberId)}</p>
                {submission.description && (
                  <p className="text-xs text-muted-foreground">{submission.description}</p>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  {submission.githubUrl && (
                    <a
                      href={submission.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-foreground underline underline-offset-2"
                    >
                      <FolderGit2 className="size-3.5" />
                      GitHub
                    </a>
                  )}
                  {submission.demoUrl && (
                    <a
                      href={submission.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-foreground underline underline-offset-2"
                    >
                      <ExternalLink className="size-3.5" />
                      Demo
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

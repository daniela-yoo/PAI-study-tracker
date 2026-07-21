import { useState } from 'react'
import { ChevronUp, Plus, Sparkles } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
import type { useAgendaBoard } from '@/hooks/useAgendaBoard'

export function QaBoard({ board }: { board: ReturnType<typeof useAgendaBoard> }) {
  const { items, loading, addItem, upvote } = board
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  async function handleSubmit() {
    if (!title.trim()) return
    await addItem({ title, content })
    setTitle('')
    setContent('')
    setOpen(false)
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold">아젠다 & 질의응답</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline" className="gap-1.5">
              <Plus className="size-3.5" />
              질문/토론 등록
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>질문 · 토론 주제 등록</DialogTitle>
              <DialogDescription>에러, 궁금한 점, Discussion 주제를 자유롭게 등록하세요.</DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label>제목</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="예: Supabase RLS 정책 설정 이슈" />
              </div>
              <div className="space-y-1.5">
                <Label>상세 내용</Label>
                <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="상황을 구체적으로 설명해 주세요" />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSubmit}>등록</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">불러오는 중...</p>
      ) : items.length === 0 ? (
        <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
          등록된 아젠다가 없습니다.
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <Card key={item.id} className="gap-0 py-3">
              <CardContent className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => upvote(item.id)}
                  className="flex flex-col items-center gap-0.5 rounded-md border px-2 py-1 text-xs font-semibold hover:bg-accent"
                >
                  <ChevronUp className="size-3.5" />
                  {item.upvotes}
                </button>
                <div className="flex-1 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-medium">{item.title}</p>
                    {item.isAiGenerated && (
                      <Badge variant="secondary" className="gap-1">
                        <Sparkles className="size-3" />
                        AI 생성
                      </Badge>
                    )}
                  </div>
                  {item.content && <p className="text-xs text-muted-foreground">{item.content}</p>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

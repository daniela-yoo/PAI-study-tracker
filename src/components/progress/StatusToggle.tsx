import { cn } from '@/lib/utils'
import type { ProgressStatus } from '@/types'

const STATUS_STYLE: Record<ProgressStatus, string> = {
  O: 'bg-success/15 text-success border-success/30 hover:bg-success/25',
  '△': 'bg-warning/15 text-warning border-warning/30 hover:bg-warning/25',
  X: 'bg-muted text-muted-foreground border-transparent hover:bg-muted/70',
}

export function StatusToggle({
  status,
  onToggle,
  label,
}: {
  status: ProgressStatus
  onToggle: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className={cn(
        'flex size-7 items-center justify-center rounded-md border text-xs font-semibold transition-colors',
        STATUS_STYLE[status]
      )}
    >
      {status}
    </button>
  )
}

import { CircleDot } from 'lucide-react'
import { statusStyle } from '../../lib/styles'

interface BadgeStatusProps {
  status: string
}

export default function BadgeStatus({ status }: BadgeStatusProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusStyle(status)}`}
    >
      <CircleDot className="w-3 h-3" />
      {status}
    </span>
  )
}

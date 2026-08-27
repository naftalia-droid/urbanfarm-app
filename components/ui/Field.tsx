import type { ReactNode } from 'react'

interface FieldProps {
  label: string
  children: ReactNode
}

export default function Field({ label, children }: FieldProps) {
  return (
    <label className="block mb-4">
      <span className="block text-xs font-medium text-ink-secondary mb-1.5">
        {label}
      </span>
      {children}
    </label>
  )
}

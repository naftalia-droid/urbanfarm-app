import { ShieldAlert } from 'lucide-react'
import { roleLabel } from '../../config/roles'
import type { RoleId } from '../../types'

interface AccessRestrictedProps {
  role: RoleId
}

export default function AccessRestricted({ role }: AccessRestrictedProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-14 h-14 rounded-full bg-danger-soft flex items-center justify-center mb-4">
        <ShieldAlert className="w-7 h-7 text-danger" />
      </div>
      <h2 className="text-base font-medium text-ink">Akses dibatasi</h2>
      <p className="text-sm text-ink-subtle mt-1 max-w-sm">
        Role{' '}
        <span className="font-medium text-ink-body">{roleLabel(role)}</span>{' '}
        tidak memiliki izin untuk membuka halaman ini.
      </p>
    </div>
  )
}

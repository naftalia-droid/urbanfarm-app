import { useState } from 'react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import { inputClass } from '../../lib/styles'
import type { Batch } from '../../types'

interface ApprovalPageProps {
  batches: Batch[]
  onUpdateBatch: (id: string, changes: Partial<Batch>) => void
}

export default function ApprovalPage({
  batches,
  onUpdateBatch,
}: ApprovalPageProps) {
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({})

  const pending = batches.filter((b) => b.status === 'Menunggu Review')
  const others = batches.filter((b) => b.status !== 'Menunggu Review')

  const approve = (id: string) => {
    onUpdateBatch(id, { status: 'Disetujui', notes: noteDrafts[id] ?? '' })
  }

  const requestRevision = (id: string) => {
    onUpdateBatch(id, {
      status: 'Perlu Revisi',
      notes: noteDrafts[id] || 'Perlu penyesuaian, mohon direvisi.',
    })
  }

  return (
    <div className="space-y-6">
      <Card
        title="Menunggu Review"
        subtitle="Modul 3 — Approval Rencana Produksi"
      >
        {!pending.length && (
          <p className="text-sm text-ink-muted py-6 text-center">
            Tidak ada rencana yang menunggu review.
          </p>
        )}
        <div className="space-y-4">
          {pending.map((batch) => (
            <div key={batch.id} className="border border-line rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-medium text-ink">{batch.id}</p>
                  <p className="text-xs text-ink-subtle">
                    {batch.commodity} · target {batch.targetKg} kg ·{' '}
                    {batch.group}
                  </p>
                </div>
                <BadgeStatus status={batch.status} />
              </div>

              <Field label="Catatan operasional">
                <textarea
                  className={inputClass}
                  rows={2}
                  placeholder="Tambahkan catatan sebelum diteruskan ke lapangan..."
                  value={noteDrafts[batch.id] ?? ''}
                  onChange={(e) =>
                    setNoteDrafts({ ...noteDrafts, [batch.id]: e.target.value })
                  }
                />
              </Field>

              <div className="flex gap-2">
                <button
                  onClick={() => approve(batch.id)}
                  className="text-xs font-medium bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-strong"
                >
                  Setujui &amp; Teruskan
                </button>
                <button
                  onClick={() => requestRevision(batch.id)}
                  className="text-xs font-medium bg-white border border-line-strong text-ink-secondary px-3 py-2 rounded-lg hover:bg-surface-subtle"
                >
                  Minta Revisi
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Riwayat Rencana Lain">
        <Table<Batch>
          columns={[
            { key: 'id', header: 'Batch ID' },
            { key: 'commodity', header: 'Komoditas' },
            {
              key: 'status',
              header: 'Status',
              render: (r) => <BadgeStatus status={r.status} />,
            },
            {
              key: 'notes',
              header: 'Catatan',
              render: (r) =>
                r.notes || <span className="text-ink-muted">—</span>,
            },
          ]}
          rows={others}
        />
      </Card>
    </div>
  )
}

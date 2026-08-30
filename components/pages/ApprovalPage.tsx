import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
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

  // Search & filter
  const [searchQuery, setSearchQuery] = useState('')
  const [poktanFilter, setPoktanFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const poktanList = useMemo(
    () => [...new Set(batches.map((b) => b.group).filter(Boolean))],
    [batches],
  )

  const pending = useMemo(
    () =>
      batches
        .filter((b) => b.status === 'Sudah Panen')
        .sort((a, b) => b.id.localeCompare(a.id)),
    [batches],
  )

  const filteredOthers = useMemo(() => {
    let result = batches
      .filter((b) => b.status !== 'Sudah Panen')
      .sort((a, b) => b.id.localeCompare(a.id))

    if (poktanFilter) {
      result = result.filter((b) => b.group === poktanFilter)
    }
    if (statusFilter) {
      result = result.filter((b) => b.status === statusFilter)
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (b) =>
          b.id.toLowerCase().includes(q) ||
          b.commodity.toLowerCase().includes(q) ||
          b.group.toLowerCase().includes(q),
      )
    }
    return result
  }, [batches, poktanFilter, statusFilter, searchQuery])

  const approve = (id: string) => {
    onUpdateBatch(id, { status: 'Selesai', notes: noteDrafts[id] ?? '' })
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
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Riwayat Rencana">
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              className={`${inputClass} pl-9`}
              placeholder="Cari batch ID, komoditas, poktan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            className={`${inputClass} sm:w-48`}
            value={poktanFilter}
            onChange={(e) => setPoktanFilter(e.target.value)}
          >
            <option value="">Semua Poktan</option>
            {poktanList.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            className={`${inputClass} sm:w-48`}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Semua Status</option>
            <option value="Belum Dimulai">Belum Dimulai</option>
            <option value="Sedang Diproduksi">Sedang Diproduksi</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>

        <Table<Batch>
          columns={[
            { key: 'id', header: 'Batch ID' },
            { key: 'commodity', header: 'Komoditas' },
            { key: 'group', header: 'Poktan' },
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
          rows={filteredOthers}
        />
      </Card>
    </div>
  )
}

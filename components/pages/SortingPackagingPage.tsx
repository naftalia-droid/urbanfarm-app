'use client'

import { useState } from 'react'
import { ClipboardCheck, PackagePlus } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Field from '../ui/Field'
import { inputClass } from '../../lib/styles'
import type { Batch, SortQuality } from '../../types'

interface SortingPackagingPageProps {
  batches: Batch[]
}

interface SortEntry {
  id: string
  batchId: string
  kualitas: SortQuality
}

interface PackagingEntry {
  id: string
  jenisPackaging: string
  deskripsi: string
}

interface SortFormState {
  batchId: string
  kualitas: SortQuality
}

interface PackagingFormState {
  jenisPackaging: string
  deskripsi: string
}

function generateSortId(existingCount: number): string {
  return `SORT-2026-${String(existingCount + 1).padStart(3, '0')}`
}

function generatePackId(existingCount: number): string {
  return `PACK-2026-${String(existingCount + 1).padStart(3, '0')}`
}

export default function SortingPackagingPage({
  batches,
}: SortingPackagingPageProps) {
  const [sortEntries, setSortEntries] = useState<SortEntry[]>([])
  const [packagingEntries, setPackagingEntries] = useState<PackagingEntry[]>(
    [],
  )

  const [sortForm, setSortForm] = useState<SortFormState>({
    batchId: batches[0]?.id ?? '',
    kualitas: 'Baik',
  })
  const [packagingForm, setPackagingForm] = useState<PackagingFormState>({
    jenisPackaging: '',
    deskripsi: '',
  })

  const submitSort = (event: React.FormEvent) => {
    event.preventDefault()
    if (!sortForm.batchId) return

    setSortEntries((prev) => [
      {
        id: generateSortId(prev.length),
        batchId: sortForm.batchId,
        kualitas: sortForm.kualitas,
      },
      ...prev,
    ])
    setSortForm({ batchId: batches[0]?.id ?? '', kualitas: 'Baik' })
  }

  const submitPackaging = (event: React.FormEvent) => {
    event.preventDefault()
    if (!packagingForm.jenisPackaging || !packagingForm.deskripsi) return

    setPackagingEntries((prev) => [
      {
        id: generatePackId(prev.length),
        jenisPackaging: packagingForm.jenisPackaging,
        deskripsi: packagingForm.deskripsi,
      },
      ...prev,
    ])
    setPackagingForm({ jenisPackaging: '', deskripsi: '' })
  }

  return (
    <div className="space-y-6">
      <Card
        title="Sortasi"
        subtitle="Catat hasil sortasi kualitas per batch"
      >
        <form onSubmit={submitSort} className="mb-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Batch sortasi">
              <select
                className={inputClass}
                value={sortForm.batchId}
                onChange={(e) =>
                  setSortForm({ ...sortForm, batchId: e.target.value })
                }
              >
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.id} — {b.commodity}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Kualitas">
              <select
                className={inputClass}
                value={sortForm.kualitas}
                onChange={(e) =>
                  setSortForm({
                    ...sortForm,
                    kualitas: e.target.value as SortQuality,
                  })
                }
              >
                <option>Kurang Baik</option>
                <option>Cukup</option>
                <option>Baik</option>
              </select>
            </Field>
          </div>

          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            <ClipboardCheck className="w-3.5 h-3.5 inline mr-1" /> Simpan
            Sortasi
          </button>
        </form>

        <Table<SortEntry>
          columns={[
            { key: 'batchId', header: 'Batch' },
            { key: 'kualitas', header: 'Kualitas' },
          ]}
          rows={sortEntries}
          emptyLabel="Belum ada data sortasi."
        />
      </Card>

      <Card
        title="Packaging"
        subtitle="Catat jenis dan deskripsi packaging yang digunakan"
      >
        <form onSubmit={submitPackaging} className="mb-5">
          <Field label="Jenis packaging">
            <input
              className={inputClass}
              value={packagingForm.jenisPackaging}
              onChange={(e) =>
                setPackagingForm({
                  ...packagingForm,
                  jenisPackaging: e.target.value,
                })
              }
              placeholder="cth. Plastik vakum, kardus, mika"
            />
          </Field>

          <Field label="Deskripsi">
            <textarea
              className={inputClass}
              rows={2}
              value={packagingForm.deskripsi}
              onChange={(e) =>
                setPackagingForm({
                  ...packagingForm,
                  deskripsi: e.target.value,
                })
              }
              placeholder="cth. Dikemas 500 gram per pack, label tanggal produksi"
            />
          </Field>

          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            <PackagePlus className="w-3.5 h-3.5 inline mr-1" /> Simpan
            Packaging
          </button>
        </form>

        <Table<PackagingEntry>
          columns={[
            { key: 'jenisPackaging', header: 'Jenis Packaging' },
            { key: 'deskripsi', header: 'Deskripsi' },
          ]}
          rows={packagingEntries}
          emptyLabel="Belum ada data packaging."
        />
      </Card>
    </div>
  )
}

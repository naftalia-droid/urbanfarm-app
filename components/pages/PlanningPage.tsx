'use client'

import { useState } from 'react'
import { ClipboardList, Clock, CheckCircle2 } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Modal from '../ui/Modal'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import StatCard from '../ui/StatCard'
import { inputClass } from '../../lib/styles'
import { generateBatchId } from '../../data/mockData'
import type { Batch, Land } from '../../types'

interface PlanningPageProps {
  lands: Land[]
  batches: Batch[]
  onAddBatch: (batch: Batch) => void
}

interface FormState {
  commodity: string
  group: string
  targetKg: string
  needsChitosan: boolean
}

const emptyForm: FormState = {
  commodity: '',
  group: '',
  targetKg: '',
  needsChitosan: false,
}

export default function PlanningPage({
  lands,
  batches,
  onAddBatch,
}: PlanningPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.commodity || !form.targetKg) return
    onAddBatch({
      id: generateBatchId(batches.length),
      commodity: form.commodity,
      group: form.group || 'Belum ditentukan',
      targetKg: Number(form.targetKg),
      status: 'Menunggu Review',
      notes: '',
      needsChitosan: form.needsChitosan,
      treatment: null,
      harvestKg: null,
      distribution: null,
      cost: null,
      financeValidated: false,
    })
    setForm(emptyForm)
    setModalOpen(false)
  }

  const pendingCount = batches.filter(
    (b) => b.status === 'Menunggu Review',
  ).length
  const approvedCount = batches.filter((b) => b.status === 'Disetujui').length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Batch"
          value={batches.length}
          icon={ClipboardList}
          tone="brand"
        />
        <StatCard
          label="Menunggu Review"
          value={pendingCount}
          icon={Clock}
          tone="warning"
        />
        <StatCard
          label="Disetujui"
          value={approvedCount}
          icon={CheckCircle2}
          tone="accent"
        />
      </div>

      <Card
        title="Data Lahan Tersedia"
        subtitle="Sumber data untuk menyusun rencana produksi"
      >
        <Table<Land>
          columns={[
            { key: 'name', header: 'Nama Lahan' },
            { key: 'area', header: 'Luas (m²)' },
            { key: 'commodity', header: 'Komoditas' },
          ]}
          rows={lands}
        />
      </Card>

      <Card
        title="Rencana Produksi per Batch"
        subtitle="Modul 2 — Production Planning"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs font-medium bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-strong"
          >
            + Susun Rencana Baru
          </button>
        }
      >
        <Table<Batch>
          columns={[
            { key: 'id', header: 'Production Batch ID' },
            { key: 'commodity', header: 'Komoditas' },
            { key: 'targetKg', header: 'Target (Kg)' },
            { key: 'group', header: 'Kelompok' },
            {
              key: 'status',
              header: 'Status',
              render: (r) => <BadgeStatus status={r.status} />,
            },
            {
              key: 'notes',
              header: 'Catatan Manajer',
              render: (r) =>
                r.notes || <span className="text-ink-muted">—</span>,
            },
          ]}
          rows={batches}
        />
      </Card>

      <Modal
        open={modalOpen}
        title="Susun Rencana Produksi"
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit}>
          <Field label="Komoditas">
            <input
              className={inputClass}
              value={form.commodity}
              onChange={(e) => setForm({ ...form, commodity: e.target.value })}
              placeholder="cth. Selada Hijau"
            />
          </Field>
          <Field label="Kelompok tani pelaksana">
            <input
              className={inputClass}
              value={form.group}
              onChange={(e) => setForm({ ...form, group: e.target.value })}
              placeholder="cth. Poktan Sumber Makmur"
            />
          </Field>
          <Field label="Target panen mingguan (Kg)">
            <input
              type="number"
              className={inputClass}
              value={form.targetKg}
              onChange={(e) => setForm({ ...form, targetKg: e.target.value })}
              placeholder="cth. 100"
            />
          </Field>
          <label className="flex items-center gap-2 mb-4 text-sm text-ink-body">
            <input
              type="checkbox"
              checked={form.needsChitosan}
              onChange={(e) =>
                setForm({ ...form, needsChitosan: e.target.checked })
              }
            />
            Komoditas ini memerlukan treatment nano-chitosan
          </label>
          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            Kirim untuk Approval
          </button>
        </form>
      </Modal>
    </div>
  )
}

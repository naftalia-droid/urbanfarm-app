'use client'

import { useState } from 'react'
import { MapPin, LandPlot, CheckCircle2 } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Modal from '../ui/Modal'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import StatCard from '../ui/StatCard'
import { inputClass } from '../../lib/styles'
import { generateLandId } from '../../data/mockData'
import type { Land } from '../../types'

interface LandInputPageProps {
  lands: Land[]
  onAddLand: (land: Land) => void
}

interface FormState {
  name: string
  area: string
  commodity: string
  sarana: string
}

const emptyForm: FormState = { name: '', area: '', commodity: '', sarana: '' }

export default function LandInputPage({
  lands,
  onAddLand,
}: LandInputPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.area || !form.commodity) return

    onAddLand({
      id: generateLandId(lands.length),
      name: form.name,
      area: Number(form.area),
      commodity: form.commodity,
      sarana: form.sarana,
      synced: true,
    })
    setForm(emptyForm)
    setModalOpen(false)
  }

  const totalArea = lands.reduce((sum, l) => sum + l.area, 0)
  const activeCount = lands.filter((l) => l.synced).length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Lahan" value={lands.length} icon={MapPin} tone="brand" />
        <StatCard label="Total Luas (m²)" value={totalArea} icon={LandPlot} tone="info" />
        <StatCard label="Lahan Aktif" value={activeCount} icon={CheckCircle2} tone="accent" />
      </div>

      <Card
        title="Data Lahan Terdaftar"
        subtitle="Modul 1 — Farm & Land Management"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs font-medium bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-strong"
          >
            + Input Lahan Baru
          </button>
        }
      >
        <Table<Land>
          columns={[
            { key: 'name', header: 'Nama Lahan' },
            { key: 'area', header: 'Luas (m²)' },
            { key: 'commodity', header: 'Komoditas' },
            { key: 'sarana', header: 'Sarana / Prasarana' },
            {
              key: 'synced',
              header: 'Status Integrasi',
              render: (r) => (
                <BadgeStatus status={r.synced ? 'Aktif' : 'Tertunda'} />
              ),
            },
          ]}
          rows={lands}
        />
      </Card>

      <Modal
        open={modalOpen}
        title="Input Lahan & Sarana"
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit}>
          <Field label="Nama lahan">
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="cth. Lahan Blok D-04"
            />
          </Field>
          <Field label="Luas (m²)">
            <input
              type="number"
              className={inputClass}
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder="cth. 75"
            />
          </Field>
          <Field label="Jenis komoditas">
            <input
              className={inputClass}
              value={form.commodity}
              onChange={(e) => setForm({ ...form, commodity: e.target.value })}
              placeholder="cth. Kangkung"
            />
          </Field>
          <Field label="Kebutuhan sarana / prasarana">
            <textarea
              className={inputClass}
              rows={2}
              value={form.sarana}
              onChange={(e) => setForm({ ...form, sarana: e.target.value })}
              placeholder="cth. Pompa air, green house"
            />
          </Field>
          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            Simpan Data Lahan
          </button>
        </form>
      </Modal>
    </div>
  )
}
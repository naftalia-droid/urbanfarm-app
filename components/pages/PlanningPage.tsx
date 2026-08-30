'use client'

import { useState } from 'react'
import { ClipboardList, Clock, CheckCircle2, Plus, X } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Modal from '../ui/Modal'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import StatCard from '../ui/StatCard'
import { inputClass } from '../../lib/styles'
import { generateBatchId } from '../../data/mockData'
import type { Batch, Land, TreatmentItem } from '../../types'

interface PlanningPageProps {
  lands: Land[]
  batches: Batch[]
  onAddBatch: (batch: Batch) => void
}

interface TreatmentRow {
  jenis: string
  jumlah: string
  satuan: string
}

interface FormState {
  commodity: string
  group: string
  seedQty: string
  seedUnit: string
  targetHarvestQty: string
  targetHarvestUnit: string
  plantingDate: string
  estimatedHarvestDate: string
  fertilizerQty: string
  fertilizerUnit: string
  treatments: TreatmentRow[]
}

const emptyTreatmentRow: TreatmentRow = { jenis: '', jumlah: '', satuan: '' }

const emptyForm: FormState = {
  commodity: '',
  group: '',
  seedQty: '',
  seedUnit: '',
  targetHarvestQty: '',
  targetHarvestUnit: '',
  plantingDate: '',
  estimatedHarvestDate: '',
  fertilizerQty: '',
  fertilizerUnit: '',
  treatments: [{ ...emptyTreatmentRow }],
}

export default function PlanningPage({
  lands,
  batches,
  onAddBatch,
}: PlanningPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [detailLand, setDetailLand] = useState<Land | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const addTreatmentRow = () => {
    setForm((prev) => ({
      ...prev,
      treatments: [...prev.treatments, { ...emptyTreatmentRow }],
    }))
  }

  const removeTreatmentRow = (index: number) => {
    setForm((prev) => ({
      ...prev,
      treatments: prev.treatments.filter((_, i) => i !== index),
    }))
  }

  const updateTreatmentRow = (
    index: number,
    key: keyof TreatmentRow,
    value: string,
  ) => {
    setForm((prev) => ({
      ...prev,
      treatments: prev.treatments.map((row, i) =>
        i === index ? { ...row, [key]: value } : row,
      ),
    }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.commodity || !form.targetHarvestQty) return

    const treatments: TreatmentItem[] = form.treatments
      .filter((row) => row.jenis.trim() !== '')
      .map((row) => ({
        jenis: row.jenis,
        jumlah: Number(row.jumlah) || 0,
        satuan: row.satuan,
      }))

    onAddBatch({
      id: generateBatchId(batches.length),
      commodity: form.commodity,
      group: form.group || 'Belum ditentukan',
      status: 'Belum Dimulai',
      notes: '',
      seedQty: form.seedQty ? Number(form.seedQty) : null,
      seedUnit: form.seedUnit,
      targetHarvestQty: form.targetHarvestQty
        ? Number(form.targetHarvestQty)
        : null,
      targetHarvestUnit: form.targetHarvestUnit,
      plantingDate: form.plantingDate,
      estimatedHarvestDate: form.estimatedHarvestDate,
      fertilizerQty: form.fertilizerQty ? Number(form.fertilizerQty) : null,
      fertilizerUnit: form.fertilizerUnit,
      treatments,
      // compat: dipakai halaman lain (Approval, Harvest, Finance)
      targetKg: form.targetHarvestQty ? Number(form.targetHarvestQty) : 0,
      needsChitosan: treatments.length > 0,
      treatment: null,
      harvestKg: null,
      distribution: null,
      cost: null,
      financeValidated: false,
    })
    setForm(emptyForm)
    setModalOpen(false)
  }

  const inProgressCount = batches.filter(
    (b) => b.status === 'Sedang Diproduksi',
  ).length
  const harvestedCount = batches.filter(
    (b) => b.status === 'Sudah Panen' || b.status === 'Selesai',
  ).length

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
          label="Sedang Diproduksi"
          value={inProgressCount}
          icon={Clock}
          tone="warning"
        />
        <StatCard
          label="Sudah Panen"
          value={harvestedCount}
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
            {
              key: 'name',
              header: 'Nama Lahan',
              render: (r) => (
                <button
                  type="button"
                  onClick={() => setDetailLand(r)}
                  className="font-medium text-brand-strong hover:underline"
                >
                  {r.name}
                </button>
              ),
            },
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
            {
              key: 'seedQty',
              header: 'Jumlah Bibit',
              render: (r) =>
                r.seedQty != null ? (
                  `${r.seedQty} ${r.seedUnit}`
                ) : (
                  <span className="text-ink-muted">—</span>
                ),
            },
            {
              key: 'plantingDate',
              header: 'Tanggal Tanam',
              render: (r) => r.plantingDate || <span className="text-ink-muted">—</span>,
            },
            {
              key: 'estimatedHarvestDate',
              header: 'Estimasi Panen',
              render: (r) =>
                r.estimatedHarvestDate || (
                  <span className="text-ink-muted">—</span>
                ),
            },
            {
              key: 'targetHarvestQty',
              header: 'Target Panen',
              render: (r) =>
                r.targetHarvestQty != null ? (
                  `${r.targetHarvestQty} ${r.targetHarvestUnit}`
                ) : (
                  <span className="text-ink-muted">—</span>
                ),
            },
            {
              key: 'fertilizerQty',
              header: 'Kebutuhan Pupuk',
              render: (r) =>
                r.fertilizerQty != null ? (
                  `${r.fertilizerQty} ${r.fertilizerUnit}`
                ) : (
                  <span className="text-ink-muted">—</span>
                ),
            },
            {
              key: 'treatments',
              header: 'Kebutuhan Treatment',
              render: (r) =>
                r.treatments.length > 0 ? (
                  r.treatments
                    .map((t) => `${t.jenis} (${t.jumlah} ${t.satuan})`)
                    .join(', ')
                ) : (
                  <span className="text-ink-muted">—</span>
                ),
            },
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
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSubmit}>
          <Field label="Komoditas">
            <input
              className={inputClass}
              value={form.commodity}
              onChange={(e) => updateField('commodity', e.target.value)}
              placeholder="cth. Selada Hijau"
            />
          </Field>

          <Field label="Kelompok tani pelaksana">
            <input
              className={inputClass}
              value={form.group}
              onChange={(e) => updateField('group', e.target.value)}
              placeholder="cth. Poktan Sumber Makmur"
            />
          </Field>

          <Field label="Jumlah bibit">
            <div className="grid grid-cols-5 gap-2">
              <input
                type="number"
                className={`${inputClass} col-span-3`}
                value={form.seedQty}
                onChange={(e) => updateField('seedQty', e.target.value)}
                placeholder="cth. 500"
              />
              <input
                className={`${inputClass} col-span-2`}
                value={form.seedUnit}
                onChange={(e) => updateField('seedUnit', e.target.value)}
                placeholder="Satuan"
              />
            </div>
          </Field>

          <Field label="Perkiraan target panen">
            <div className="grid grid-cols-5 gap-2">
              <input
                type="number"
                className={`${inputClass} col-span-3`}
                value={form.targetHarvestQty}
                onChange={(e) =>
                  updateField('targetHarvestQty', e.target.value)
                }
                placeholder="cth. 100"
              />
              <input
                className={`${inputClass} col-span-2`}
                value={form.targetHarvestUnit}
                onChange={(e) =>
                  updateField('targetHarvestUnit', e.target.value)
                }
                placeholder="Satuan"
              />
            </div>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Tanggal mulai tanam">
              <input
                type="date"
                className={inputClass}
                value={form.plantingDate}
                onChange={(e) => updateField('plantingDate', e.target.value)}
              />
            </Field>
            <Field label="Tanggal estimasi panen">
              <input
                type="date"
                className={inputClass}
                value={form.estimatedHarvestDate}
                onChange={(e) =>
                  updateField('estimatedHarvestDate', e.target.value)
                }
              />
            </Field>
          </div>

          <Field label="Kebutuhan pupuk">
            <div className="grid grid-cols-5 gap-2">
              <input
                type="number"
                className={`${inputClass} col-span-3`}
                value={form.fertilizerQty}
                onChange={(e) => updateField('fertilizerQty', e.target.value)}
                placeholder="cth. 10"
              />
              <input
                className={`${inputClass} col-span-2`}
                value={form.fertilizerUnit}
                onChange={(e) => updateField('fertilizerUnit', e.target.value)}
                placeholder="Satuan"
              />
            </div>
          </Field>

          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-ink-body">
              Kebutuhan treatment
            </label>
            <div className="rounded-lg border border-line overflow-hidden">
              <div className="grid grid-cols-[2fr_1.2fr_1.2fr_24px] gap-2 bg-surface-subtle px-3 py-2 text-xs font-medium text-ink-subtle">
                <span>Jenis</span>
                <span>Jumlah</span>
                <span>Satuan</span>
                <span />
              </div>
              {form.treatments.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[2fr_1.2fr_1.2fr_24px] gap-2 px-3 py-2 items-center border-t border-line"
                >
                  <input
                    className={inputClass}
                    value={row.jenis}
                    onChange={(e) =>
                      updateTreatmentRow(index, 'jenis', e.target.value)
                    }
                    placeholder="Nano-chitosan"
                  />
                  <input
                    type="number"
                    className={inputClass}
                    value={row.jumlah}
                    onChange={(e) =>
                      updateTreatmentRow(index, 'jumlah', e.target.value)
                    }
                    placeholder="5"
                  />
                  <input
                    className={inputClass}
                    value={row.satuan}
                    onChange={(e) =>
                      updateTreatmentRow(index, 'satuan', e.target.value)
                    }
                    placeholder="ml"
                  />
                  <button
                    type="button"
                    onClick={() => removeTreatmentRow(index)}
                    disabled={form.treatments.length === 1}
                    className="rounded-md p-1 text-ink-muted hover:bg-surface-subtle hover:text-ink disabled:opacity-30"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addTreatmentRow}
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand-strong hover:underline"
            >
              <Plus size={14} /> Tambah Treatment
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            Kirim untuk Approval
          </button>
        </form>
      </Modal>

      {/* Modal: Detail Data Lahan Terdaftar */}
      <Modal
        open={detailLand !== null}
        title={detailLand ? detailLand.name : 'Detail Lahan'}
        onClose={() => setDetailLand(null)}
        maxWidthClass="max-w-lg"
      >
        {detailLand && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink-subtle">
                Status Integrasi
              </span>
              <BadgeStatus status={detailLand.synced ? 'Aktif' : 'Tertunda'} />
            </div>

            <div>
              <p className="text-xs text-ink-subtle">Alamat Lengkap</p>
              <p className="text-sm text-ink-body">{detailLand.address}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-ink-subtle">Latitude</p>
                <p className="text-sm text-ink-body">
                  {detailLand.latitude || '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Longitude</p>
                <p className="text-sm text-ink-body">
                  {detailLand.longitude || '—'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-ink-subtle">Media Tanam</p>
                <p className="text-sm text-ink-body">
                  {detailLand.mediaTanam}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Sumber Air</p>
                <p className="text-sm text-ink-body">
                  {detailLand.sumberAir}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-ink-subtle">Sarana yang Dimiliki</p>
              <p className="text-sm text-ink-body">
                {detailLand.sarana || '—'}
              </p>
            </div>

            <div>
              <p className="text-xs text-ink-subtle">
                Prasarana yang Dimiliki
              </p>
              <p className="text-sm text-ink-body">
                {detailLand.prasarana || '—'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

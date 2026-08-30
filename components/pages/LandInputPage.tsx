'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import { inputClass } from '../../lib/styles'
import { generateLandId } from '../../data/mockData'
import type { Land, MediaTanam, SumberAir } from '../../types'

interface LandInputPageProps {
  lands: Land[]
  onAddLand: (land: Land) => void
}

interface FormState {
  name: string
  address: string
  latitude: string
  longitude: string
  mediaTanam: MediaTanam
  sumberAir: SumberAir
  sarana: string
  prasarana: string
}

const MEDIA_TANAM_OPTIONS: MediaTanam[] = [
  'Poly Bag',
  'Kolam',
  'Tanah',
  'Pipa Hidroponik',
]

const SUMBER_AIR_OPTIONS: SumberAir[] = ['PDAM', 'Sumur', 'Sungai', 'Air Laut']

const emptyForm: FormState = {
  name: '',
  address: '',
  latitude: '',
  longitude: '',
  mediaTanam: 'Tanah',
  sumberAir: 'PDAM',
  sarana: '',
  prasarana: '',
}

export default function LandInputPage({
  lands,
  onAddLand,
}: LandInputPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [detailLand, setDetailLand] = useState<Land | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name || !form.address) return

    onAddLand({
      id: generateLandId(lands.length),
      name: form.name,
      address: form.address,
      latitude: form.latitude,
      longitude: form.longitude,
      mediaTanam: form.mediaTanam,
      sumberAir: form.sumberAir,
      sarana: form.sarana,
      prasarana: form.prasarana,
      synced: true,
    })
    setForm(emptyForm)
    setModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <Card
        title="Data Lahan Terdaftar"
        subtitle="Modul 1 — Farm & Land Management"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs font-medium bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-strong"
          >
            + Input Data Lahan
          </button>
        }
      >
        <Table<Land>
          columns={[
            {
              key: 'name',
              header: 'Nama Poktan',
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
            { key: 'address', header: 'Alamat Lengkap' },
            { key: 'mediaTanam', header: 'Media Tanam' },
            { key: 'sumberAir', header: 'Sumber Air' },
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

      {/* Modal: Input Data Lahan */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-lg font-semibold text-ink">
                Input Data Lahan
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface-subtle hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5">
              <Field label="Nama lahan">
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="cth. Lahan Blok D-04"
                />
              </Field>

              <Field label="Alamat lengkap">
                <textarea
                  className={inputClass}
                  rows={2}
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="cth. Jl. Tani Makmur No. 5, Surabaya"
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="Latitude">
                  <input
                    className={inputClass}
                    value={form.latitude}
                    onChange={(e) => updateField('latitude', e.target.value)}
                    placeholder="cth. -7.2575"
                  />
                </Field>
                <Field label="Longitude">
                  <input
                    className={inputClass}
                    value={form.longitude}
                    onChange={(e) => updateField('longitude', e.target.value)}
                    placeholder="cth. 112.7521"
                  />
                </Field>
              </div>

              <Field label="Media tanam">
                <select
                  className={inputClass}
                  value={form.mediaTanam}
                  onChange={(e) =>
                    updateField('mediaTanam', e.target.value as MediaTanam)
                  }
                >
                  {MEDIA_TANAM_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Sumber air">
                <select
                  className={inputClass}
                  value={form.sumberAir}
                  onChange={(e) =>
                    updateField('sumberAir', e.target.value as SumberAir)
                  }
                >
                  {SUMBER_AIR_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Sarana yang dimiliki">
                <input
                  className={inputClass}
                  value={form.sarana}
                  onChange={(e) => updateField('sarana', e.target.value)}
                  placeholder="cth. Pompa air, green house"
                />
              </Field>

              <Field label="Prasarana yang dimiliki">
                <input
                  className={inputClass}
                  value={form.prasarana}
                  onChange={(e) => updateField('prasarana', e.target.value)}
                  placeholder="cth. Jalan akses, listrik"
                />
              </Field>

              <button
                type="submit"
                className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
              >
                Simpan Data Lahan
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Detail Poktan */}
      {detailLand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-lg font-semibold text-ink">
                Detail {detailLand.name}
              </h2>
              <button
                type="button"
                onClick={() => setDetailLand(null)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface-subtle hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-subtle">
                  Status Integrasi
                </span>
                <BadgeStatus
                  status={detailLand.synced ? 'Aktif' : 'Tertunda'}
                />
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
          </div>
        </div>
      )}
    </div>
  )
}

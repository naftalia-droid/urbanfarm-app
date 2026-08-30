'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Field from '../ui/Field'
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

type GeocodeStatus = 'idle' | 'loading' | 'success' | 'error'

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

// Ubah alamat jadi koordinat lewat API route kita sendiri (app/api/geocode),
// yang meneruskan request ke Google Geocoding API di sisi server.
async function geocodeAddress(
  address: string,
): Promise<{ lat: string; lon: string } | null> {
  try {
    const res = await fetch(`/api/geocode?address=${encodeURIComponent(address)}`)
    if (!res.ok) return null
    const data = await res.json()
    if (!data.lat || !data.lon) return null
    return { lat: data.lat, lon: data.lon }
  } catch {
    return null
  }
}

// Peta pakai Google Maps Embed API. Key ini PUBLIC (kelihatan di browser),
// makanya wajib dibatasi lewat HTTP referrer restriction di Google Cloud Console.
function mapEmbedUrl(lat: string, lon: string): string {
  const embedKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY
  return `https://www.google.com/maps/embed/v1/place?key=${embedKey}&q=${lat},${lon}&zoom=16`
}

function mapLinkUrl(lat: string, lon: string): string {
  return `https://www.google.com/maps?q=${lat},${lon}`
}

export default function LandInputPage({
  lands,
  onAddLand,
}: LandInputPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [detailLand, setDetailLand] = useState<Land | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [geocodeStatus, setGeocodeStatus] = useState<GeocodeStatus>('idle')

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  // Cari koordinat otomatis setiap kali alamat diubah (debounce 800ms).
  useEffect(() => {
    if (!modalOpen) return
    if (!form.address || form.address.trim().length < 5) {
      setGeocodeStatus('idle')
      return
    }
    setGeocodeStatus('loading')
    const timer = setTimeout(async () => {
      const result = await geocodeAddress(form.address)
      if (result) {
        setForm((prev) => ({
          ...prev,
          latitude: result.lat,
          longitude: result.lon,
        }))
        setGeocodeStatus('success')
      } else {
        setGeocodeStatus('error')
      }
    }, 800)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.address, modalOpen])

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
    setGeocodeStatus('idle')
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
              key: 'sarana',
              header: 'Sarana',
              render: (r) => r.sarana || '—',
            },
            {
              key: 'prasarana',
              header: 'Prasarana',
              render: (r) => r.prasarana || '—',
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

              <div className="mb-4">
                <p className="mb-1.5 text-sm font-medium text-ink-body">
                  Lokasi di peta
                </p>
                {geocodeStatus === 'idle' && (
                  <div className="flex h-40 items-center justify-center rounded-lg border border-line bg-surface-subtle px-4 text-center text-xs text-ink-muted">
                    Peta akan muncul otomatis setelah alamat diisi
                  </div>
                )}
                {geocodeStatus === 'loading' && (
                  <div className="flex h-40 items-center justify-center rounded-lg border border-line bg-surface-subtle px-4 text-center text-xs text-ink-muted">
                    Mencari lokasi...
                  </div>
                )}
                {geocodeStatus === 'error' && (
                  <div className="flex h-40 items-center justify-center rounded-lg border border-line bg-surface-subtle px-4 text-center text-xs text-ink-muted">
                    Lokasi tidak ditemukan, coba alamat yang lebih spesifik
                  </div>
                )}
                {geocodeStatus === 'success' && form.latitude && form.longitude && (
                  <div className="space-y-1.5">
                    <iframe
                      title="Lokasi lahan"
                      className="h-40 w-full rounded-lg border border-line"
                      src={mapEmbedUrl(form.latitude, form.longitude)}
                    />
                    <p className="text-xs text-ink-subtle">
                      Koordinat: {form.latitude}, {form.longitude}
                    </p>
                  </div>
                )}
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
              <div>
                <p className="text-xs text-ink-subtle">Alamat Lengkap</p>
                <p className="text-sm text-ink-body">{detailLand.address}</p>
              </div>

              <div>
                <p className="mb-1.5 text-xs text-ink-subtle">Lokasi di Peta</p>
                {detailLand.latitude && detailLand.longitude ? (
                  <div className="space-y-1.5">
                    <iframe
                      title={`Peta ${detailLand.name}`}
                      className="h-48 w-full rounded-lg border border-line"
                      src={mapEmbedUrl(detailLand.latitude, detailLand.longitude)}
                    />
                    <p className="text-xs text-ink-subtle">
                      Koordinat: {detailLand.latitude}, {detailLand.longitude}
                    </p>
                    <a
                      href={mapLinkUrl(detailLand.latitude, detailLand.longitude)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs text-brand-strong hover:underline"
                    >
                      Buka peta penuh
                    </a>
                  </div>
                ) : (
                  <p className="text-sm text-ink-body">
                    Lokasi belum tersedia
                  </p>
                )}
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

import { useState, useMemo } from 'react'
import { Upload, AlertTriangle, Search } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Modal from '../ui/Modal'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import { inputClass } from '../../lib/styles'
import { generateActivityId } from '../../data/mockData'
import type { Activity, ActivityStage, Batch } from '../../types'

interface ActivityPageProps {
  batches: Batch[]
  activities: Activity[]
  onAddActivity: (activity: Activity) => void
  onUpdateBatch: (id: string, changes: Partial<Batch>) => void
}

interface FormState {
  batchId: string
  stage: ActivityStage
  desc: string
}

interface PoktanIssue {
  id: string
  batchId: string
  jenisMasalah: string
  deskripsi: string
  foto: string
  timestamp: string
}

interface IssueFormState {
  batchId: string
  jenisMasalah: string
  deskripsi: string
}

// Timestamp otomatis saat laporan/kendala dikirim, mirip kolom "Timestamp" di Google Form.
function generateTimestamp(): string {
  return new Date().toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function generateIssueId(existingCount: number): string {
  return `ISSUE-2026-${String(existingCount + 1).padStart(3, '0')}`
}

const STAGES: ActivityStage[] = ['Tanam', 'Perawatan', 'Panen']

export default function ActivityPage({
  batches,
  activities,
  onAddActivity,
  onUpdateBatch,
}: ActivityPageProps) {
  const activeTasks = batches.filter(
    (b) => b.status === 'Belum Dimulai' || b.status === 'Sedang Diproduksi',
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [detailBatch, setDetailBatch] = useState<Batch | null>(null)
  const [photoName, setPhotoName] = useState('')
  const [form, setForm] = useState<FormState>({
    batchId: activeTasks[0]?.id ?? '',
    stage: 'Tanam',
    desc: '',
  })

  const [issues, setIssues] = useState<PoktanIssue[]>([])
  const [issuePhotoName, setIssuePhotoName] = useState('')
  const [issueForm, setIssueForm] = useState<IssueFormState>({
    batchId: batches[0]?.id ?? '',
    jenisMasalah: '',
    deskripsi: '',
  })

  // --- Search & Filter untuk laporan aktivitas ---
  const [activitySearch, setActivitySearch] = useState('')
  const [stageFilter, setStageFilter] = useState<string>('')

  const filteredActivities = useMemo(() => {
    let result = activities
    if (stageFilter) {
      result = result.filter((a) => a.stage === stageFilter)
    }
    if (activitySearch) {
      const q = activitySearch.toLowerCase()
      result = result.filter(
        (a) =>
          a.batchId.toLowerCase().includes(q) ||
          a.desc.toLowerCase().includes(q) ||
          a.date.toLowerCase().includes(q),
      )
    }
    return result
  }, [activities, stageFilter, activitySearch])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.batchId || !form.desc || !photoName) return

    onAddActivity({
      id: generateActivityId(activities.length),
      batchId: form.batchId,
      date: generateTimestamp(),
      stage: form.stage,
      desc: form.desc,
      photo: photoName,
    })

    // Alur status batch: Belum Dimulai -> Sedang Diproduksi -> Sudah Panen
    const relatedBatch = batches.find((b) => b.id === form.batchId)
    if (form.stage === 'Panen') {
      onUpdateBatch(form.batchId, { status: 'Sudah Panen' })
    } else if (relatedBatch && relatedBatch.status === 'Belum Dimulai') {
      onUpdateBatch(form.batchId, { status: 'Sedang Diproduksi' })
    }

    setForm({
      batchId: activeTasks[0]?.id ?? '',
      stage: 'Tanam',
      desc: '',
    })
    setPhotoName('')
    setModalOpen(false)
  }

  const submitIssue = (event: React.FormEvent) => {
    event.preventDefault()
    if (!issueForm.batchId || !issueForm.jenisMasalah || !issueForm.deskripsi)
      return

    setIssues((prev) => [
      {
        id: generateIssueId(prev.length),
        batchId: issueForm.batchId,
        jenisMasalah: issueForm.jenisMasalah,
        deskripsi: issueForm.deskripsi,
        foto: issuePhotoName || '—',
        timestamp: generateTimestamp(),
      },
      ...prev,
    ])
    setIssueForm({
      batchId: batches[0]?.id ?? '',
      jenisMasalah: '',
      deskripsi: '',
    })
    setIssuePhotoName('')
  }

  return (
    <div className="space-y-6">
      <Card
        title="Tugas Aktif"
        subtitle="Bersumber dari rencana yang sudah disetujui Manajer"
      >
        <Table<Batch>
          columns={[
            {
              key: 'id',
              header: 'Batch ID',
              render: (r) => (
                <button
                  type="button"
                  onClick={() => setDetailBatch(r)}
                  className="font-medium text-brand-strong hover:underline"
                >
                  {r.id}
                </button>
              ),
            },
            { key: 'commodity', header: 'Komoditas' },
            { key: 'group', header: 'Poktan' },
            {
              key: 'status',
              header: 'Status',
              render: (r) => <BadgeStatus status={r.status} />,
            },
          ]}
          rows={activeTasks}
          emptyLabel="Belum ada tugas yang disetujui untuk dikerjakan."
        />
      </Card>

      <Card
        title="Laporan Aktivitas Harian"
        subtitle="Modul 4 — Farm Operations"
        action={
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs font-medium bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-strong"
          >
            + Buat Laporan
          </button>
        }
      >
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              className={`${inputClass} pl-9`}
              placeholder="Cari batch ID, deskripsi..."
              value={activitySearch}
              onChange={(e) => setActivitySearch(e.target.value)}
            />
          </div>
          <select
            className={`${inputClass} sm:w-48`}
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
          >
            <option value="">Semua Tahapan</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <Table<Activity>
          columns={[
            { key: 'date', header: 'Tanggal' },
            { key: 'batchId', header: 'Batch ID' },
            {
              key: 'stage',
              header: 'Tahapan',
              render: (r) => <BadgeStatus status={r.stage} />,
            },
            { key: 'desc', header: 'Deskripsi Kegiatan' },
            {
              key: 'photo',
              header: 'Foto Log',
              render: (r) => (
                <span className="inline-flex items-center gap-1 text-ink-subtle text-xs">
                  <Upload className="w-3 h-3" />
                  {r.photo}
                </span>
              ),
            },
          ]}
          rows={filteredActivities}
        />
      </Card>

      <Card
        title="Kendala Poktan"
        subtitle="Laporkan kendala di lapangan terkait suatu batch produksi"
      >
        <form onSubmit={submitIssue} className="mb-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Batch produksi">
              <select
                className={inputClass}
                value={issueForm.batchId}
                onChange={(e) =>
                  setIssueForm({ ...issueForm, batchId: e.target.value })
                }
              >
                {batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.id} — {b.commodity}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Jenis masalah">
              <input
                className={inputClass}
                value={issueForm.jenisMasalah}
                onChange={(e) =>
                  setIssueForm({ ...issueForm, jenisMasalah: e.target.value })
                }
                placeholder="cth. Serangan hama, gagal panen, alat rusak"
              />
            </Field>
          </div>

          <Field label="Deskripsi masalah">
            <textarea
              className={inputClass}
              rows={2}
              value={issueForm.deskripsi}
              onChange={(e) =>
                setIssueForm({ ...issueForm, deskripsi: e.target.value })
              }
              placeholder="cth. Daun mulai layu sejak 2 hari lalu, diduga kekurangan air"
            />
          </Field>

          <Field label="Foto">
            <input
              type="file"
              accept="image/*"
              className={`${inputClass} py-1.5`}
              onChange={(e) =>
                setIssuePhotoName(e.target.files?.[0]?.name ?? '')
              }
            />
          </Field>

          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            <AlertTriangle className="w-3.5 h-3.5 inline mr-1" /> Laporkan
            Kendala
          </button>
        </form>

        <Table<PoktanIssue>
          columns={[
            { key: 'timestamp', header: 'Timestamp' },
            { key: 'batchId', header: 'Batch Produksi' },
            { key: 'jenisMasalah', header: 'Jenis Masalah' },
            { key: 'deskripsi', header: 'Deskripsi Masalah' },
            {
              key: 'foto',
              header: 'Foto',
              render: (r) => (
                <span className="inline-flex items-center gap-1 text-ink-subtle text-xs">
                  <Upload className="w-3 h-3" />
                  {r.foto}
                </span>
              ),
            },
          ]}
          rows={issues}
          emptyLabel="Belum ada kendala yang dilaporkan."
        />
      </Card>

      <Modal
        open={modalOpen}
        title="Laporan Aktivitas Harian"
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit}>
          <Field label="Batch produksi">
            <select
              className={inputClass}
              value={form.batchId}
              onChange={(e) => setForm({ ...form, batchId: e.target.value })}
            >
              {activeTasks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.id} — {t.commodity}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Tahapan">
            <select
              className={inputClass}
              value={form.stage}
              onChange={(e) =>
                setForm({ ...form, stage: e.target.value as ActivityStage })
              }
            >
              {STAGES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Deskripsi kegiatan">
            <textarea
              className={inputClass}
              rows={2}
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              placeholder="cth. Penyiraman dan pemupukan blok B-12"
            />
          </Field>
          <Field label="Foto kegiatan">
            <input
              type="file"
              accept="image/*"
              className={`${inputClass} py-1.5`}
              onChange={(e) => setPhotoName(e.target.files?.[0]?.name ?? '')}
            />
          </Field>
          <button
            type="submit"
            className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-lg hover:bg-brand-strong"
          >
            Kirim Laporan
          </button>
        </form>
      </Modal>

      {/* Modal: Detail Histori Rencana Produksi per Batch */}
      <Modal
        open={detailBatch !== null}
        title={detailBatch ? `Detail ${detailBatch.id}` : 'Detail Batch'}
        onClose={() => setDetailBatch(null)}
        maxWidthClass="max-w-lg"
      >
        {detailBatch && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink-subtle">Status</span>
              <BadgeStatus status={detailBatch.status} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-ink-subtle">Komoditas</p>
                <p className="text-sm text-ink-body">
                  {detailBatch.commodity}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Kelompok</p>
                <p className="text-sm text-ink-body">{detailBatch.group}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-ink-subtle">Jumlah Bibit</p>
                <p className="text-sm text-ink-body">
                  {detailBatch.seedQty != null
                    ? `${detailBatch.seedQty} ${detailBatch.seedUnit}`
                    : '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Target Panen</p>
                <p className="text-sm text-ink-body">
                  {detailBatch.targetHarvestQty != null
                    ? `${detailBatch.targetHarvestQty} ${detailBatch.targetHarvestUnit}`
                    : '—'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-ink-subtle">Tanggal Mulai Tanam</p>
                <p className="text-sm text-ink-body">
                  {detailBatch.plantingDate || '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-ink-subtle">Estimasi Panen</p>
                <p className="text-sm text-ink-body">
                  {detailBatch.estimatedHarvestDate || '—'}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-ink-subtle">Kebutuhan Pupuk</p>
              <p className="text-sm text-ink-body">
                {detailBatch.fertilizerQty != null
                  ? `${detailBatch.fertilizerQty} ${detailBatch.fertilizerUnit}`
                  : '—'}
              </p>
            </div>

            <div>
              <p className="text-xs text-ink-subtle mb-1.5">
                Kebutuhan Treatment
              </p>
              {detailBatch.treatments.length > 0 ? (
                <div className="rounded-lg border border-line overflow-hidden">
                  <div className="grid grid-cols-3 gap-2 bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-subtle">
                    <span>Jenis</span>
                    <span>Jumlah</span>
                    <span>Satuan</span>
                  </div>
                  {detailBatch.treatments.map((t, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-3 gap-2 px-3 py-1.5 border-t border-line text-sm text-ink-body"
                    >
                      <span>{t.jenis}</span>
                      <span>{t.jumlah}</span>
                      <span>{t.satuan}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-ink-body">—</p>
              )}
            </div>

            <div>
              <p className="text-xs text-ink-subtle">Catatan Manajer</p>
              <p className="text-sm text-ink-body">
                {detailBatch.notes || '—'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

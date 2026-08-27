import { useState } from 'react'
import { Upload } from 'lucide-react'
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
}

interface FormState {
  batchId: string
  date: string
  stage: ActivityStage
  desc: string
  issue: string
}

export default function ActivityPage({
  batches,
  activities,
  onAddActivity,
}: ActivityPageProps) {
  const activeTasks = batches.filter(
    (b) => b.status === 'Disetujui' || b.status === 'Siap Panen',
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<FormState>({
    batchId: activeTasks[0]?.id ?? '',
    date: '',
    stage: 'Tanam',
    desc: '',
    issue: '',
  })

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.batchId || !form.date || !form.desc) return

    onAddActivity({
      id: generateActivityId(activities.length),
      batchId: form.batchId,
      date: form.date,
      stage: form.stage,
      desc: form.desc,
      photo: 'log-foto.jpg',
    })
    setForm({
      batchId: activeTasks[0]?.id ?? '',
      date: '',
      stage: 'Tanam',
      desc: '',
      issue: '',
    })
    setModalOpen(false)
  }

  return (
    <div className="space-y-6">
      <Card
        title="Tugas Aktif"
        subtitle="Bersumber dari rencana yang sudah disetujui Manajer"
      >
        <Table<Batch>
          columns={[
            { key: 'id', header: 'Batch ID' },
            { key: 'commodity', header: 'Komoditas' },
            { key: 'group', header: 'Kelompok' },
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
        <Table<Activity>
          columns={[
            { key: 'date', header: 'Tanggal' },
            { key: 'batchId', header: 'Batch ID' },
            { key: 'stage', header: 'Tahapan' },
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
          rows={activities}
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
          <Field label="Tanggal">
            <input
              type="date"
              className={inputClass}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </Field>
          <Field label="Tahapan">
            <select
              className={inputClass}
              value={form.stage}
              onChange={(e) =>
                setForm({ ...form, stage: e.target.value as ActivityStage })
              }
            >
              <option>Tanam</option>
              <option>Perawatan</option>
              <option>Kendala Lapangan</option>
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
          <Field label="Catatan kendala (opsional, diteruskan ke Manajer/UNESA)">
            <textarea
              className={inputClass}
              rows={2}
              value={form.issue}
              onChange={(e) => setForm({ ...form, issue: e.target.value })}
              placeholder="cth. Ada serangan hama ringan"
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
    </div>
  )
}

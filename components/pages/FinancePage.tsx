import { useState } from 'react'
import { FileDown, ClipboardList, Wallet, CheckCircle2 } from 'lucide-react'
import Card from '../ui/Card'
import Table from '../ui/Table'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import StatCard from '../ui/StatCard'
import { inputClass } from '../../lib/styles'
import type { Batch, BatchWithCost, Cost, RoleId } from '../../types'

interface FinancePageProps {
  role: RoleId
  batches: Batch[]
  onUpdateBatch: (id: string, changes: Partial<Batch>) => void
}

type CostDraft = Partial<Record<keyof Cost, string>>

function withCostCalculated(batches: Batch[]): BatchWithCost[] {
  return batches.map((batch) => {
    const cost = batch.cost ?? { benih: 0, pupuk: 0, tenagaKerja: 0 }
    const total = cost.benih + cost.pupuk + cost.tenagaKerja
    const hpp = batch.harvestKg ? Math.round(total / batch.harvestKg) : null
    return { ...batch, total, hpp }
  })
}

function formatRupiah(value: number): string {
  return `Rp${value.toLocaleString('id-ID')}`
}

export default function FinancePage({
  role,
  batches,
  onUpdateBatch,
}: FinancePageProps) {
  const isEditor = role === 'PERENCANA' || role === 'MANAJER'
  const [costDrafts, setCostDrafts] = useState<Record<string, CostDraft>>({})

  const batchesWithCost = withCostCalculated(batches)

  const saveCost = (id: string) => {
    const draft = costDrafts[id] ?? {}
    onUpdateBatch(id, {
      cost: {
        benih: Number(draft.benih) || 0,
        pupuk: Number(draft.pupuk) || 0,
        tenagaKerja: Number(draft.tenagaKerja) || 0,
      },
    })
  }

  const validateFinance = (id: string) => {
    onUpdateBatch(id, { financeValidated: true })
  }

  const totalBiaya = batchesWithCost.reduce((sum, b) => sum + b.total, 0)
  const validatedCount = batchesWithCost.filter(
    (b) => b.financeValidated,
  ).length

  if (isEditor) {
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
            label="Total Biaya"
            value={formatRupiah(totalBiaya)}
            icon={Wallet}
            tone="info"
          />
          <StatCard
            label="Tervalidasi"
            value={`${validatedCount} / ${batches.length}`}
            icon={CheckCircle2}
            tone="accent"
          />
        </div>

        <div>
          <p className="mb-3 text-xs text-ink-subtle">
            Modul 3 — Cost &amp; HPP Management
          </p>

          <div className="space-y-4">
            {batchesWithCost.map((batch) => (
              <Card
                key={batch.id}
                title={batch.id}
                subtitle={`${batch.commodity} · ${batch.group}`}
              >
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <Field label="Benih (Rp)">
                    <input
                      type="number"
                      className={inputClass}
                      defaultValue={batch.cost?.benih}
                      onChange={(e) =>
                        setCostDrafts({
                          ...costDrafts,
                          [batch.id]: {
                            ...costDrafts[batch.id],
                            benih: e.target.value,
                          },
                        })
                      }
                    />
                  </Field>
                  <Field label="Pupuk (Rp)">
                    <input
                      type="number"
                      className={inputClass}
                      defaultValue={batch.cost?.pupuk}
                      onChange={(e) =>
                        setCostDrafts({
                          ...costDrafts,
                          [batch.id]: {
                            ...costDrafts[batch.id],
                            pupuk: e.target.value,
                          },
                        })
                      }
                    />
                  </Field>
                  <Field label="Tenaga kerja (Rp)">
                    <input
                      type="number"
                      className={inputClass}
                      defaultValue={batch.cost?.tenagaKerja}
                      onChange={(e) =>
                        setCostDrafts({
                          ...costDrafts,
                          [batch.id]: {
                            ...costDrafts[batch.id],
                            tenagaKerja: e.target.value,
                          },
                        })
                      }
                    />
                  </Field>
                </div>

                <div className="flex items-center justify-between bg-surface-subtle rounded-lg px-4 py-3 mb-3">
                  <span className="text-xs text-ink-subtle">
                    Total biaya:{' '}
                    <strong className="text-ink-body">
                      {formatRupiah(batch.total)}
                    </strong>
                  </span>
                  <span className="text-xs text-ink-subtle">
                    HPP/kg:{' '}
                    <strong className="text-ink-body">
                      {batch.hpp ? formatRupiah(batch.hpp) : '— (belum panen)'}
                    </strong>
                  </span>
                  {batch.financeValidated && <BadgeStatus status="Disetujui" />}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => saveCost(batch.id)}
                    className="text-xs font-medium bg-white border border-line-strong text-ink-secondary px-3 py-2 rounded-lg hover:bg-surface-subtle"
                  >
                    Simpan Biaya
                  </button>
                  <button
                    onClick={() => validateFinance(batch.id)}
                    className="text-xs font-medium bg-brand text-white px-3 py-2 rounded-lg hover:bg-brand-strong"
                  >
                    Validasi Data Keuangan
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const totalProduksi = batchesWithCost.reduce(
    (sum, b) => sum + (b.harvestKg ?? 0),
    0,
  )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <p className="text-xs text-ink-subtle">Total Produksi</p>
          <p className="text-xl font-medium text-ink mt-1">
            {totalProduksi} kg
          </p>
        </Card>
        <Card>
          <p className="text-xs text-ink-subtle">Batch Tervalidasi</p>
          <p className="text-xl font-medium text-ink mt-1">
            {validatedCount} / {batchesWithCost.length}
          </p>
        </Card>
        <Card>
          <p className="text-xs text-ink-subtle">Batch Aktif</p>
          <p className="text-xl font-medium text-ink mt-1">
            {batchesWithCost.length}
          </p>
        </Card>
      </div>

      <Card
        title="Ringkasan Statistik per Batch"
        subtitle="Mode read-only — DKPP & BRIDA"
        action={
          <button className="inline-flex items-center gap-1.5 text-xs font-medium bg-white border border-line-strong text-ink-secondary px-3 py-2 rounded-lg hover:bg-surface-subtle">
            <FileDown className="w-3.5 h-3.5" /> Ekspor Data Kajian
          </button>
        }
      >
        <Table<BatchWithCost>
          columns={[
            { key: 'id', header: 'Batch ID' },
            { key: 'commodity', header: 'Komoditas' },
            {
              key: 'harvestKg',
              header: 'Hasil (Kg)',
              render: (r) => r.harvestKg ?? '—',
            },
            {
              key: 'hpp',
              header: 'HPP/Kg',
              render: (r) => (r.hpp ? formatRupiah(r.hpp) : '—'),
            },
            {
              key: 'financeValidated',
              header: 'Validasi',
              render: (r) => (
                <BadgeStatus
                  status={r.financeValidated ? 'Disetujui' : 'Tertunda'}
                />
              ),
            },
          ]}
          rows={batchesWithCost}
        />
      </Card>
    </div>
  )
}

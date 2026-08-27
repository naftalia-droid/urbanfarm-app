import { useState } from 'react'
import { FlaskConical, PackageCheck } from 'lucide-react'
import Card from '../ui/Card'
import Field from '../ui/Field'
import BadgeStatus from '../ui/BadgeStatus'
import { inputClass } from '../../lib/styles'
import type { Batch, Distribution, RoleId } from '../../types'

interface HarvestPageProps {
  role: RoleId
  batches: Batch[]
  onUpdateBatch: (id: string, changes: Partial<Batch>) => void
}

interface TreatmentDraft {
  dosis?: string
  tanggal?: string
}

interface HarvestDraft {
  kg?: number
  distribution?: Distribution
}

export default function HarvestPage({
  role,
  batches,
  onUpdateBatch,
}: HarvestPageProps) {
  const [treatmentDrafts, setTreatmentDrafts] = useState<
    Record<string, TreatmentDraft>
  >({})
  const [harvestDrafts, setHarvestDrafts] = useState<
    Record<string, HarvestDraft>
  >({})

  const readyBatches = batches.filter(
    (b) => b.status === 'Siap Panen' || b.status === 'Dipanen',
  )

  const submitTreatment = (id: string) => {
    const draft = treatmentDrafts[id] ?? {}
    onUpdateBatch(id, {
      treatment: { dosis: draft.dosis ?? '-', tanggal: draft.tanggal ?? '-' },
    })
  }

  const submitHarvest = (id: string) => {
    const draft = harvestDrafts[id] ?? {}
    onUpdateBatch(id, {
      harvestKg: draft.kg ?? 0,
      distribution: draft.distribution ?? 'Dijual Langsung',
      status: 'Dipanen',
    })
  }

  return (
    <div className="space-y-4">
      {readyBatches.length === 0 && (
        <Card>
          <p className="text-sm text-ink-muted py-6 text-center">
            Belum ada batch berstatus siap panen.
          </p>
        </Card>
      )}

      {readyBatches.map((batch) => (
        <Card
          key={batch.id}
          title={batch.id}
          subtitle={`${batch.commodity} · ${batch.group}`}
        >
          <div className="flex items-center gap-2 mb-4">
            <BadgeStatus status={batch.status} />
            {batch.needsChitosan && (
              <span className="inline-flex items-center gap-1 text-xs text-accent bg-accent-soft border border-accent-soft px-2.5 py-1 rounded-full">
                <FlaskConical className="w-3 h-3" /> Perlu treatment
                nano-chitosan
              </span>
            )}
          </div>

          {batch.needsChitosan && (role === 'MITRA' || role === 'PENGAWAS') && (
            <div className="border border-accent-soft bg-accent-soft/40 rounded-lg p-4 mb-4">
              <p className="text-xs font-medium text-accent-strong mb-3">
                Form treatment nano-chitosan (Mitra Riset — ITS)
              </p>
              {batch.treatment ? (
                <p className="text-sm text-ink-body">
                  Treatment tercatat: dosis{' '}
                  <strong>{batch.treatment.dosis}</strong>, tanggal{' '}
                  <strong>{batch.treatment.tanggal}</strong>.
                </p>
              ) : role === 'MITRA' ? (
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Dosis">
                    <input
                      className={inputClass}
                      placeholder="cth. 5ml/L"
                      onChange={(e) =>
                        setTreatmentDrafts({
                          ...treatmentDrafts,
                          [batch.id]: {
                            ...treatmentDrafts[batch.id],
                            dosis: e.target.value,
                          },
                        })
                      }
                    />
                  </Field>
                  <Field label="Tanggal treatment">
                    <input
                      type="date"
                      className={inputClass}
                      onChange={(e) =>
                        setTreatmentDrafts({
                          ...treatmentDrafts,
                          [batch.id]: {
                            ...treatmentDrafts[batch.id],
                            tanggal: e.target.value,
                          },
                        })
                      }
                    />
                  </Field>
                  <button
                    onClick={() => submitTreatment(batch.id)}
                    className="col-span-2 bg-accent text-white text-xs font-medium py-2 rounded-lg hover:bg-accent-strong"
                  >
                    Simpan Data Treatment
                  </button>
                </div>
              ) : (
                <p className="text-sm text-ink-muted">
                  Menunggu Mitra Riset (ITS) menginput data treatment.
                </p>
              )}
            </div>
          )}

          {role === 'OPERASIONAL' && (
            <div className="border border-line rounded-lg p-4">
              <p className="text-xs font-medium text-ink-body mb-3">
                Input hasil panen (Operasional)
              </p>
              {batch.harvestKg != null ? (
                <p className="text-sm text-ink-body">
                  Hasil panen tercatat: <strong>{batch.harvestKg} kg</strong>,
                  distribusi: <strong>{batch.distribution}</strong>.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Jumlah hasil panen (Kg)">
                    <input
                      type="number"
                      className={inputClass}
                      onChange={(e) =>
                        setHarvestDrafts({
                          ...harvestDrafts,
                          [batch.id]: {
                            ...harvestDrafts[batch.id],
                            kg: Number(e.target.value),
                          },
                        })
                      }
                    />
                  </Field>
                  <Field label="Status distribusi">
                    <select
                      className={inputClass}
                      onChange={(e) =>
                        setHarvestDrafts({
                          ...harvestDrafts,
                          [batch.id]: {
                            ...harvestDrafts[batch.id],
                            distribution: e.target.value as Distribution,
                          },
                        })
                      }
                    >
                      <option>Dijual Langsung</option>
                      <option>Diolah</option>
                    </select>
                  </Field>
                  <button
                    onClick={() => submitHarvest(batch.id)}
                    className="col-span-2 bg-brand text-white text-xs font-medium py-2 rounded-lg hover:bg-brand-strong"
                  >
                    <PackageCheck className="w-3.5 h-3.5 inline mr-1" /> Simpan
                    Hasil Panen
                  </button>
                </div>
              )}
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}

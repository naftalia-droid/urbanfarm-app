export interface TableColumn<T> {
  key: string
  header: string
  render?: (row: T) => React.ReactNode
}

interface TableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  emptyLabel?: string
}

export default function Table<T extends object>({
  columns,
  rows,
  emptyLabel = 'Belum ada data.',
}: TableProps<T>) {
  if (!rows.length) {
    return (
      <p className="text-sm text-ink-muted py-6 text-center">{emptyLabel}</p>
    )
  }

  return (
    <div className="overflow-x-auto -mx-5">
      <table className="text-sm">
        <thead>
          <tr className="text-left text-ink-subtle bg-surface-secondary/60 border-b border-line">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-5 py-2.5 font-medium whitespace-nowrap first:pl-5 last:pr-5"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className={`border-b border-line-subtle last:border-0 ${index % 2 === 1 ? 'bg-surface-subtle/60' : ''}`}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-5 py-3 text-ink-body whitespace-nowrap first:pl-5 last:pr-5"
                >
                  {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
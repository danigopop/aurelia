import { statusLabels, statusOrder } from '../state/store'
import type { SubjectStats } from '../lib/progress'

export function StatusBar({ stats }: { stats: SubjectStats }) {
  return (
    <div>
      <div className="status-bar" role="img" aria-label={statusOrder.map(s => `${stats.counts[s]} ${statusLabels[s]}`).join(', ')}>
        {statusOrder.filter(s => s !== 'not-started').map(s => stats.counts[s] > 0 && (
          <i key={s} className={`seg-${s}`} style={{ width: `${(stats.counts[s] / stats.total) * 100}%` }} />
        ))}
      </div>
      <div className="status-legend">
        {statusOrder.map(s => <span key={s}><b className={`seg-${s}`} />{statusLabels[s]} <em>{stats.counts[s]}</em></span>)}
      </div>
    </div>
  )
}

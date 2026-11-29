import { statusLabels, type TopicStatus } from '../state/store'

export function StatusPill({ status }: { status: TopicStatus }) {
  return <span className={`status-pill status-${status}`}>{statusLabels[status]}</span>
}

import { pendingDays } from '../data/cases'
import './CaseCard.css'

function formatDate(date) {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function CaseCard({ caseItem }) {
  const days = pendingDays(caseItem.dueDate)
  const overdue = days < 0

  let dueLabel
  if (overdue) dueLabel = `Overdue by ${Math.abs(days)}d`
  else if (days === 0) dueLabel = 'Due today'
  else dueLabel = `${days}d left`

  return (
    <div className="case-card">
      <div className="case-card-left">
        <span className="case-id">{caseItem.id}</span>
        {caseItem.flagged && <span className="flag-badge">Flagged</span>}
      </div>

      <div className="case-card-fields">
        <div className="case-card-field">
          <span className="field-label">Owner</span>
          <span className="field-value">{caseItem.owner}</span>
        </div>
        <div className="case-card-field">
          <span className="field-label">Assignee</span>
          <span className="field-value">{caseItem.assignee}</span>
        </div>
        <div className="case-card-field">
          <span className="field-label">Submitted</span>
          <span className="field-value">{formatDate(caseItem.submissionDate)}</span>
        </div>
        <div className="case-card-field">
          <span className="field-label">Due</span>
          <span className="field-value">{formatDate(caseItem.dueDate)}</span>
        </div>
      </div>

      <div className="case-card-right">
        <span className={`priority-badge priority-${caseItem.priority.toLowerCase()}`}>
          {caseItem.priority}
        </span>
        <span className={`pending-days ${overdue ? 'overdue' : ''}`}>{dueLabel}</span>
      </div>
    </div>
  )
}

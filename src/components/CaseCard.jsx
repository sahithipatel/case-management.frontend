import { pendingDays } from '../data/cases'
import './CaseCard.css'

function formatDate(date) {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function CaseCard({ caseItem, onToggleFlag, onSelect }) {
  const days = pendingDays(caseItem.dueDate)
  const overdue = days < 0
  const dueLabel = `${Math.abs(days)}`

  return (
    <div
      className="case-card"
      onClick={() => onSelect(caseItem.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onSelect(caseItem.id)
      }}
    >
      <div className={`case-card-body ${caseItem.flagged ? 'case-card-flagged' : ''}`}>
        <div className="case-card-top">
          <div className="case-card-left">
            <span className="case-id">{caseItem.id}</span>
            <button
              type="button"
              className={`flag-toggle ${caseItem.flagged ? 'flag-active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                onToggleFlag(caseItem.id)
              }}
              aria-pressed={caseItem.flagged}
              aria-label={caseItem.flagged ? 'Unflag case' : 'Flag case'}
            >
              <svg viewBox="0 0 24 24" width="18" height="18">
                <line
                  x1="5"
                  y1="3"
                  x2="5"
                  y2="21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M5 4c2-1.5 4-1.5 6 0s4 1.5 6 0v8c-2 1.5-4 1.5-6 0s-4-1.5-6 0V4z"
                  fill={caseItem.flagged ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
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
          </div>

          <span className={`priority-badge priority-${caseItem.priority.toLowerCase()}`}>
            {caseItem.priority}
          </span>
        </div>

        <div className="case-card-bottom">
          <div className="case-card-field due-field">
            <span className="field-label">Due</span>
            <span className="field-value">{formatDate(caseItem.dueDate)}</span>
          </div>

          <div className="case-card-comments">
            <span className="field-label">Comments</span>

            {caseItem.comments.length > 0 ? (
              <div className="comments-list">
                {caseItem.comments.map((c) => (
                  <div className="comment-item" key={c.id}>
                    <span className="comment-text">{c.text}</span>
                    <span className="comment-date">{formatDate(c.date)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <span className="field-value">N/A</span>
            )}
          </div>
        </div>
      </div>

      <div className={`case-card-days ${overdue ? 'days-overdue' : 'days-ontrack'}`}>
        <span className="days-value">{dueLabel}</span>
        <span className="days-caption">{overdue ? 'Days overdue' : 'Days left'}</span>
      </div>
    </div>
  )
}

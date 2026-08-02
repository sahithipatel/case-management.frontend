import { useState } from 'react'
import { pendingDays } from '../data/cases'
import './LoginModal.css'
import './CaseCard.css'
import './CaseDetailModal.css'

function formatDate(date) {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function CaseDetailModal({
  caseItem,
  onClose,
  onToggleFlag,
  onAddComment,
  onSetApproval,
  onSetStatus,
}) {
  const [commentText, setCommentText] = useState('')
  const [emailMessage, setEmailMessage] = useState('')
  const [emailSent, setEmailSent] = useState(false)

  const days = pendingDays(caseItem.dueDate)
  const overdue = days < 0

  function handleAddComment(e) {
    e.preventDefault()
    if (!commentText.trim()) return
    onAddComment(caseItem.id, commentText)
    setCommentText('')
  }

  function handleSendEmail(e) {
    e.preventDefault()
    if (!emailMessage.trim()) return
    setEmailSent(true)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="case-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="case-modal-header">
          <h2>{caseItem.id}</h2>
          <button
            type="button"
            className={`flag-toggle ${caseItem.flagged ? 'flag-active' : ''}`}
            onClick={() => onToggleFlag(caseItem.id)}
            aria-pressed={caseItem.flagged}
            aria-label={caseItem.flagged ? 'Unflag case' : 'Flag case'}
          >
            <svg viewBox="0 0 24 24" width="20" height="20">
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

        <div className="case-modal-details">
          <div className="detail-field">
            <span className="field-label">Owner</span>
            <span className="field-value">{caseItem.owner}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">Assignee</span>
            <span className="field-value">{caseItem.assignee}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">Priority</span>
            <span className={`priority-badge priority-${caseItem.priority.toLowerCase()}`}>
              {caseItem.priority}
            </span>
          </div>
          <div className="detail-field">
            <span className="field-label">Submitted</span>
            <span className="field-value">{formatDate(caseItem.submissionDate)}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">Due</span>
            <span className="field-value">{formatDate(caseItem.dueDate)}</span>
          </div>
          <div className="detail-field">
            <span className="field-label">Status</span>
            <span className={overdue ? 'status-overdue' : 'status-ontrack'}>
              {overdue ? `${Math.abs(days)} days overdue` : `${days} days left`}
            </span>
          </div>
        </div>

        <div className="case-modal-section status-section">
          <h3>Case Status</h3>
          <div className="status-actions">
            <span className={`case-status-badge case-status-${caseItem.status}`}>
              {caseItem.status === 'open' ? 'Open' : 'Closed'}
            </span>
            <button
              type="button"
              className={caseItem.status === 'open' ? 'close-case-btn' : 'reopen-case-btn'}
              onClick={() =>
                onSetStatus(caseItem.id, caseItem.status === 'open' ? 'closed' : 'open')
              }
            >
              {caseItem.status === 'open' ? 'Close case' : 'Reopen case'}
            </button>
          </div>
        </div>

        <div className="case-modal-section approval-section">
          <h3>Approval</h3>
          <div className="approval-actions">
            <button
              type="button"
              className={`approve-btn ${caseItem.approval === 'approved' ? 'active' : ''}`}
              onClick={() => onSetApproval(caseItem.id, 'approved')}
            >
              Approve
            </button>
            <button
              type="button"
              className={`disapprove-btn ${caseItem.approval === 'disapproved' ? 'active' : ''}`}
              onClick={() => onSetApproval(caseItem.id, 'disapproved')}
            >
              Disapprove
            </button>
            <span className={`approval-status approval-${caseItem.approval}`}>
              {caseItem.approval === 'approved' && 'Approved'}
              {caseItem.approval === 'disapproved' && 'Disapproved'}
              {caseItem.approval === 'pending' && 'Pending'}
            </span>
          </div>
        </div>

        <div className="case-modal-section">
          <h3>Comments</h3>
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
            <p className="empty-note">No comments yet.</p>
          )}

          <form className="comment-form" onSubmit={handleAddComment}>
            <input
              type="text"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" disabled={!commentText.trim()}>
              Add
            </button>
          </form>
        </div>

        <div className="case-modal-section email-section">
          <h3>Notify Client</h3>
          <form onSubmit={handleSendEmail}>
            <textarea
              placeholder="Write a message for the client..."
              value={emailMessage}
              onChange={(e) => {
                setEmailMessage(e.target.value)
                setEmailSent(false)
              }}
              rows={3}
            />
            <button type="submit" disabled={!emailMessage.trim()}>
              Send email notification
            </button>
          </form>
          {emailSent && <p className="email-sent">Email notification sent to client.</p>}
        </div>
      </div>
    </div>
  )
}

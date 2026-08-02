import { useMemo, useState } from 'react'
import { CASES, pendingDays } from '../data/cases'
import CaseCard from './CaseCard'
import CaseFilters from './CaseFilters'
import CaseDetailModal from './CaseDetailModal'
import './CaseGrid.css'

const DEFAULT_FILTERS = {
  caseId: '',
  owner: '',
  assignee: '',
  priority: '',
  flagged: '',
  overdue: '',
  status: 'open',
  submittedFrom: '',
  submittedTo: '',
  dueFrom: '',
  dueTo: '',
}

export default function CaseGrid() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [caseData, setCaseData] = useState(CASES)
  const [selectedId, setSelectedId] = useState(null)

  const owners = useMemo(() => [...new Set(CASES.map((c) => c.owner))].sort(), [])
  const assignees = useMemo(() => [...new Set(CASES.map((c) => c.assignee))].sort(), [])

  function toggleFlag(id) {
    setCaseData((prev) =>
      prev.map((c) => (c.id === id ? { ...c, flagged: !c.flagged } : c)),
    )
  }

  function setApproval(id, approval) {
    setCaseData((prev) => prev.map((c) => (c.id === id ? { ...c, approval } : c)))
  }

  function setStatus(id, status) {
    setCaseData((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)))
  }

  function addComment(id, text) {
    if (!text.trim()) return
    setCaseData((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              comments: [
                ...c.comments,
                { id: c.comments.length + 1, text: text.trim(), date: new Date() },
              ],
            }
          : c,
      ),
    )
  }

  const filteredCases = useMemo(() => {
    return caseData.filter((c) => {
      if (filters.caseId && !c.id.toLowerCase().includes(filters.caseId.toLowerCase())) {
        return false
      }
      if (filters.owner && c.owner !== filters.owner) return false
      if (filters.assignee && c.assignee !== filters.assignee) return false
      if (filters.priority && c.priority !== filters.priority) return false
      if (filters.flagged === 'yes' && !c.flagged) return false
      if (filters.flagged === 'no' && c.flagged) return false

      const days = pendingDays(c.dueDate)
      if (filters.overdue === 'overdue' && days >= 0) return false
      if (filters.overdue === 'upcoming' && days < 0) return false

      if (filters.status === 'open' && c.status !== 'open') return false
      if (filters.status === 'closed' && c.status !== 'closed') return false

      if (filters.submittedFrom && new Date(c.submissionDate) < new Date(filters.submittedFrom)) {
        return false
      }
      if (filters.submittedTo && new Date(c.submissionDate) > new Date(filters.submittedTo)) {
        return false
      }
      if (filters.dueFrom && new Date(c.dueDate) < new Date(filters.dueFrom)) return false
      if (filters.dueTo && new Date(c.dueDate) > new Date(filters.dueTo)) return false

      return true
    })
  }, [filters, caseData])

  const selectedCase = caseData.find((c) => c.id === selectedId)

  return (
    <div className="case-page">
      <CaseFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        owners={owners}
        assignees={assignees}
      />

      <div className="case-grid-wrap">
        <div className="case-grid-header">
          <h2>Cases</h2>
          <span className="case-count">
            {filteredCases.length} of {CASES.length}
          </span>
        </div>
        <div className="case-grid">
          {filteredCases.map((c) => (
            <CaseCard
              key={c.id}
              caseItem={c}
              onToggleFlag={toggleFlag}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </div>

      {selectedCase && (
        <CaseDetailModal
          caseItem={selectedCase}
          onClose={() => setSelectedId(null)}
          onToggleFlag={toggleFlag}
          onAddComment={addComment}
          onSetApproval={setApproval}
          onSetStatus={setStatus}
        />
      )}
    </div>
  )
}

import { useState } from 'react'
import './CaseFilters.css'

export default function CaseFilters({ filters, onChange, onReset, owners, assignees }) {
  const [collapsed, setCollapsed] = useState(false)

  function update(field, value) {
    onChange({ ...filters, [field]: value })
  }

  if (collapsed) {
    return (
      <div className="case-filters case-filters-collapsed">
        <button
          type="button"
          className="filter-toggle"
          onClick={() => setCollapsed(false)}
          aria-label="Expand filters"
        >
          »
        </button>
      </div>
    )
  }

  return (
    <div className="case-filters">
      <div className="filters-header">
        <span className="filters-title">Filters</span>
        <button
          type="button"
          className="filter-toggle"
          onClick={() => setCollapsed(true)}
          aria-label="Collapse filters"
        >
          «
        </button>
      </div>

      <div className="filter-field">
        <label>Case ID</label>
        <input
          type="text"
          placeholder="e.g. CASE-1001"
          value={filters.caseId}
          onChange={(e) => update('caseId', e.target.value)}
        />
      </div>

      <div className="filter-field">
        <label>Owner</label>
        <select value={filters.owner} onChange={(e) => update('owner', e.target.value)}>
          <option value="">All owners</option>
          {owners.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Assignee</label>
        <select value={filters.assignee} onChange={(e) => update('assignee', e.target.value)}>
          <option value="">All assignees</option>
          {assignees.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Priority</label>
        <select value={filters.priority} onChange={(e) => update('priority', e.target.value)}>
          <option value="">All priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div className="filter-field">
        <label>Flagged</label>
        <select value={filters.flagged} onChange={(e) => update('flagged', e.target.value)}>
          <option value="">All</option>
          <option value="yes">Flagged only</option>
          <option value="no">Not flagged</option>
        </select>
      </div>

      <div className="filter-field">
        <label>Due Status</label>
        <select value={filters.overdue} onChange={(e) => update('overdue', e.target.value)}>
          <option value="">All</option>
          <option value="overdue">Overdue only</option>
          <option value="upcoming">Not overdue</option>
        </select>
      </div>

      <div className="filter-field">
        <label>Case Status</label>
        <select value={filters.status} onChange={(e) => update('status', e.target.value)}>
          <option value="open">Open</option>
          <option value="closed">Closed</option>
          <option value="all">All</option>
        </select>
      </div>

      <div className="filter-field">
        <label>Submitted from</label>
        <input
          type="date"
          value={filters.submittedFrom}
          onChange={(e) => update('submittedFrom', e.target.value)}
        />
      </div>

      <div className="filter-field">
        <label>Submitted to</label>
        <input
          type="date"
          value={filters.submittedTo}
          onChange={(e) => update('submittedTo', e.target.value)}
        />
      </div>

      <div className="filter-field">
        <label>Due from</label>
        <input type="date" value={filters.dueFrom} onChange={(e) => update('dueFrom', e.target.value)} />
      </div>

      <div className="filter-field">
        <label>Due to</label>
        <input type="date" value={filters.dueTo} onChange={(e) => update('dueTo', e.target.value)} />
      </div>

      <div className="filter-field filter-reset-field">
        <button type="button" className="filter-reset" onClick={onReset}>
          Clear filters
        </button>
      </div>
    </div>
  )
}

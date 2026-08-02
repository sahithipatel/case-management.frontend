import { CASES } from '../data/cases'
import CaseCard from './CaseCard'
import './CaseGrid.css'

export default function CaseGrid() {
  return (
    <div className="case-grid-wrap">
      <div className="case-grid-header">
        <h2>Cases</h2>
        <span className="case-count">{CASES.length} total</span>
      </div>
      <div className="case-grid">
        {CASES.map((c) => (
          <CaseCard key={c.id} caseItem={c} />
        ))}
      </div>
    </div>
  )
}

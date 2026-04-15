import { useState } from 'react'

export default function ChecklistItem({ item, mode, checked, disabled, note, onCheck, onNoteChange }) {
  const [expanded, setExpanded] = useState(false)

  const displayValue = item.value_by_mode ? item.value_by_mode[mode] : item.value

  return (
    <div className={`checklist-item ${checked ? 'item-checked' : ''} ${disabled ? 'item-disabled' : ''}`}>
      <div className="item-main" onClick={!disabled ? onCheck : undefined} role="button" tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => { if (!disabled && e.key === 'Enter') onCheck() }}>
        <div className={`item-checkbox ${checked ? 'cb-checked' : ''}`}>
          {checked && <span className="cb-check">✓</span>}
        </div>

        <div className="item-content">
          <div className="item-top-row">
            <span className="item-name">{item.name}</span>
            <span className={`item-value-badge ${checked ? 'vb-done' : ''}`}>{displayValue}</span>
          </div>
          <div className="item-path">{item.path}</div>
        </div>

        <button
          className="expand-btn"
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded) }}
          aria-label="展開備註"
        >
          {expanded ? '▲' : '▼'}
        </button>
      </div>

      {expanded && (
        <div className="item-detail">
          <p className="item-description">{item.description}</p>

          <div className="item-tags">
            {item.high_cpu_load && (
              <span className="tag tag-cpu">⚙ 需較多資源</span>
            )}
            {disabled && (
              <span className="tag tag-conflict">🔒 與其他套用設定衝突</span>
            )}
            {item.conflicts.length > 0 && !disabled && (
              <span className="tag tag-info">⚡ 套用後將停用衝突選項</span>
            )}
          </div>

          <div className="note-section" onClick={(e) => e.stopPropagation()}>
            <label className="note-label">📝 心得備註</label>
            <textarea
              className="note-input"
              value={note}
              onChange={(e) => onNoteChange(e.target.value)}
              placeholder="輸入您套用此設定後的體感差異..."
              rows={2}
            />
          </div>
        </div>
      )}
    </div>
  )
}

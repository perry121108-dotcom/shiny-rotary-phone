import { useState, useMemo } from 'react'
import config from '../data/config.json'
import useProgress from '../hooks/useProgress'
import ChecklistItem from './ChecklistItem'
import WarningModal from './WarningModal'

export default function ChecklistArea({ cpuTier, mode, deviceType, onComplete }) {
  const [activeCategory, setActiveCategory] = useState('nvidia')
  const [warningItem, setWarningItem] = useState(null)
  const [copyFlash, setCopyFlash] = useState(false)

  const { progress, toggleItem, updateNote } = useProgress(`${cpuTier}-${mode}`)

  const filteredSettings = useMemo(
    () => config.settings.filter((s) => s.modes.includes(mode) && s.tiers.includes(cpuTier)),
    [mode, cpuTier],
  )

  const disabledIds = useMemo(() => {
    const disabled = new Set()
    filteredSettings.forEach((s) => {
      if (progress[s.id]?.checked) {
        s.conflicts.forEach((cid) => disabled.add(cid))
      }
    })
    return disabled
  }, [filteredSettings, progress])

  const categoryCounts = useMemo(() => {
    const counts = {}
    config.categories.forEach((cat) => {
      const validItems = filteredSettings.filter((s) => s.category === cat.id && !disabledIds.has(s.id))
      const done = validItems.filter((s) => progress[s.id]?.checked).length
      counts[cat.id] = { total: validItems.length, done }
    })
    return counts
  }, [filteredSettings, progress, disabledIds])

  const validSettings = filteredSettings.filter((s) => !disabledIds.has(s.id))
  const totalItems = validSettings.length
  const totalDone = validSettings.filter((s) => progress[s.id]?.checked).length
  const pct = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0

  const handleCheck = (item) => {
    if (disabledIds.has(item.id)) return
    if (
      cpuTier === 'C' &&
      item.high_cpu_load &&
      item.warning_for_tiers.includes('C') &&
      !progress[item.id]?.checked
    ) {
      setWarningItem(item)
      return
    }
    toggleItem(item.id)
  }

  const handleWarningConfirm = () => {
    toggleItem(warningItem.id)
    setWarningItem(null)
  }

  const launchItems = filteredSettings.filter(
    (s) => s.category === 'launch_options' && progress[s.id]?.checked && s.value.startsWith('-'),
  )
  const launchString = launchItems.map((s) => s.value).join(' ')

  const handleCopy = () => {
    navigator.clipboard.writeText(launchString)
    setCopyFlash(true)
    setTimeout(() => setCopyFlash(false), 1500)
  }

  const currentItems = filteredSettings.filter((s) => s.category === activeCategory)
  const activeCat = config.categories.find((c) => c.id === activeCategory)

  return (
    <div className="checklist-layout animate-in">
      {/* ── Sidebar ── */}
      <aside className="cl-sidebar">
        <div className="progress-widget">
          <div className="pw-header">
            <span className="pw-label">完成進度</span>
            <span className="pw-count">
              {totalDone} / {totalItems}
            </span>
          </div>
          <div className="pw-bar">
            <div className="pw-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="pw-pct">{pct}%</div>
        </div>

        <nav className="sidebar-nav">
          {config.categories.map((cat) => {
            const c = categoryCounts[cat.id] || { total: 0, done: 0 }
            const allDone = c.total > 0 && c.done === c.total
            return (
              <button
                key={cat.id}
                className={`nav-item ${activeCategory === cat.id ? 'nav-active' : ''} ${allDone ? 'nav-done' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span className="nav-icon">{allDone ? '✓' : cat.icon}</span>
                <span className="nav-body">
                  <span className="nav-label">{cat.label}</span>
                  <span className="nav-sub">
                    {c.done}/{c.total} 項完成
                  </span>
                </span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-meta">
          <div className="meta-row">
            <span className="meta-key">設備</span>
            <span className="meta-val">{deviceType === 'desktop' ? '🖥 桌機' : '💻 筆電'}</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">CPU 等級</span>
            <span className="meta-val">等級 {cpuTier}</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">模式</span>
            <span className="meta-val">
              {mode === 'extreme_fps' ? '⚡ 極致幀數' : '🛡 穩定優先'}
            </span>
          </div>
        </div>

        {pct === 100 && (
          <div className="sidebar-complete-action">
            <button className="complete-btn pulse" onClick={onComplete}>
              🎉 完成設定
            </button>
          </div>
        )}
      </aside>

      {/* ── Main ── */}
      <main className="cl-main">
        <div className="cl-header">
          <h2 className="cl-title">
            <span>{activeCat?.icon}</span> {activeCat?.label}
          </h2>
          {activeCategory === 'launch_options' && (
            <div className="launch-box">
              <span className="launch-box-label">📋 已勾選啟動選項字串：</span>
              {launchString ? (
                <div className="launch-string-row">
                  <code className="launch-code">{launchString}</code>
                  <button className={`copy-btn ${copyFlash ? 'copied' : ''}`} onClick={handleCopy}>
                    {copyFlash ? '✓ 已複製' : '複製'}
                  </button>
                </div>
              ) : (
                <span className="launch-empty">尚未勾選任何啟動選項</span>
              )}
            </div>
          )}
        </div>

        <div className="cl-list">
          {currentItems.length === 0 ? (
            <div className="empty-state">此類別目前沒有適用的設定項目。</div>
          ) : (
            currentItems.map((item) => (
              <ChecklistItem
                key={item.id}
                item={item}
                mode={mode}
                checked={!!progress[item.id]?.checked}
                disabled={disabledIds.has(item.id)}
                note={progress[item.id]?.note || ''}
                onCheck={() => handleCheck(item)}
                onNoteChange={(note) => updateNote(item.id, note)}
              />
            ))
          )}
        </div>
      </main>

      {warningItem && (
        <WarningModal
          item={warningItem}
          mode={mode}
          cpuTier={cpuTier}
          onConfirm={handleWarningConfirm}
          onCancel={() => setWarningItem(null)}
        />
      )}
    </div>
  )
}

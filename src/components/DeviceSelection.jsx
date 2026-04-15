import { useState } from 'react'
import config from '../data/config.json'

export default function DeviceSelection({ onConfirm }) {
  const [deviceType, setDeviceType] = useState(null)
  const [cpuTier, setCpuTier] = useState(null)
  const [showGuide, setShowGuide] = useState(false)

  const canProceed = deviceType && cpuTier

  const devices = [
    { id: 'desktop', icon: '🖥️', label: '桌機', sub: '標準台式電腦' },
    { id: 'laptop', icon: '💻', label: '筆電', sub: '筆記型電腦' },
  ]

  const tierColors = { A: 'tier-a', B: 'tier-b', C: 'tier-c' }

  return (
    <div className="page animate-in">
      <div className="page-hero">
        <h1 className="page-title">硬體背景確認</h1>
        <p className="page-subtitle">選擇設備類型並確認您的 CPU 等級，引導助手將依此給出最適合的建議值。</p>
      </div>

      {/* Device */}
      <section className="section-card">
        <h2 className="section-heading">設備類型</h2>
        <div className="grid-2">
          {devices.map((d) => (
            <button
              key={d.id}
              className={`choice-card ${deviceType === d.id ? 'choice-selected' : ''}`}
              onClick={() => setDeviceType(d.id)}
            >
              <span className="choice-icon">{d.icon}</span>
              <span className="choice-label">{d.label}</span>
              <span className="choice-sub">{d.sub}</span>
            </button>
          ))}
        </div>
      </section>

      {/* CPU Tier */}
      <section className="section-card">
        <div className="section-heading-row">
          <h2 className="section-heading">CPU 效能等級</h2>
          <button className="ghost-btn" onClick={() => setShowGuide(!showGuide)}>
            {showGuide ? '▲ 收起' : '❓ 如何確認 CPU'}
          </button>
        </div>

        {showGuide && (
          <div className="guide-box">
            <p>
              按下 <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd> 開啟工作管理員，切換至「效能」標籤，
              點選左側 <strong>CPU</strong>，右上角即顯示完整型號。
            </p>
            <p className="guide-note">根據型號搜尋後對照下方等級說明進行選擇。</p>
          </div>
        )}

        <div className="grid-3">
          {Object.entries(config.cpu_tiers).map(([tier, data]) => (
            <button
              key={tier}
              className={`choice-card tier-card ${tierColors[tier]} ${cpuTier === tier ? 'choice-selected' : ''}`}
              onClick={() => setCpuTier(tier)}
            >
              <span className="tier-badge">等級 {tier}</span>
              <span className="choice-label">{data.label.split('—')[1]?.trim()}</span>
              <span className="choice-sub">{data.examples}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="action-row">
        <button className="btn-primary" disabled={!canProceed} onClick={() => onConfirm(deviceType, cpuTier)}>
          下一步：選擇優化目標 →
        </button>
      </div>
    </div>
  )
}

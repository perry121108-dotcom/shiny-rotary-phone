import config from '../data/config.json'

export default function ModeSelection({ cpuTier, onConfirm, onBack }) {
  const tier = config.cpu_tiers[cpuTier]

  return (
    <div className="page animate-in">
      <div className="page-hero">
        <h1 className="page-title">選擇優化目標</h1>
        <p className="page-subtitle">根據您的需求與硬體狀況，選擇最適合的優化方向。</p>
      </div>

      <div className="mode-grid">
        <button className="mode-card mode-extreme" onClick={() => onConfirm('extreme_fps')}>
          <div className="mode-glow" />
          <span className="mode-icon">⚡</span>
          <span className="mode-label">極致幀數模式</span>
          <span className="mode-desc">
            追求最高 FPS 數字
            <br />
            適合硬體效能強大的玩家
          </span>
          {cpuTier === 'C' && (
            <span className="mode-warn-tag">⚠ 部分設定需謹慎</span>
          )}
        </button>

        <button className="mode-card mode-stable" onClick={() => onConfirm('stable_priority')}>
          <div className="mode-glow mode-glow-stable" />
          <span className="mode-icon">🛡️</span>
          <span className="mode-label">穩定優先模式</span>
          <span className="mode-desc">
            追求 1% Low FPS 穩定
            <br />
            適合容易掉幀、FPS 起伏大的玩家
          </span>
        </button>
      </div>

      {tier && (
        <div className="mouse-card">
          <div className="mouse-card-header">
            <span className="mouse-icon">🖱️</span>
            <span className="mouse-title">滑鼠回報率建議 — CPU 等級 {cpuTier}</span>
          </div>
          <div className="mouse-rate">{tier.mouse_polling_rate}</div>
          <p className="mouse-note">{tier.mouse_polling_note}</p>
        </div>
      )}

      <div className="action-row">
        <button className="btn-secondary" onClick={onBack}>
          ← 返回
        </button>
      </div>
    </div>
  )
}

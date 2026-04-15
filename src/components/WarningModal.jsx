export default function WarningModal({ item, mode, cpuTier, onConfirm, onCancel }) {
  const displayValue = item.value_by_mode ? item.value_by_mode[mode] : item.value

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">⚠️</div>
        <h2 className="modal-title">高負載設定警告</h2>
        <p className="modal-body">
          您的 CPU 等級為{' '}
          <strong className="highlight">等級 {cpuTier}（低階/舊款）</strong>，而您正在套用：
        </p>
        <div className="modal-item-preview">
          <span className="modal-item-name">{item.name}</span>
          <span className="modal-item-arrow">→</span>
          <span className="modal-item-value">{displayValue}</span>
        </div>
        <p className="modal-warning-text">
          此設定需要較多系統資源。在低階 CPU 上強行啟用，可能導致{' '}
          <strong>FPS 不穩定或更嚴重的掉幀</strong>，效果可能適得其反。
        </p>
        <p className="modal-suggestion">
          💡 建議切換至「穩定優先模式」，或保持此選項的預設（保守）值。
        </p>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel}>
            ← 返回，不套用
          </button>
          <button className="btn-danger" onClick={onConfirm}>
            我了解風險，仍要套用
          </button>
        </div>
      </div>
    </div>
  )
}

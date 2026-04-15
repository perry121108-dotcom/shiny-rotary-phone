import React from 'react'

export default function SetupComplete({ onReset }) {
  const handleLaunch = () => {
    // Attempt to launch steam with CS2 and the launch options or just simple steam:// URL
    window.location.href = 'steam://run/730'
  }

  return (
    <div className="setup-complete animate-in">
      <div className="sc-content">
        <div className="sc-icon">🏆</div>
        <h2 className="sc-title">設定已全部完成！</h2>
        <p className="sc-desc">
          您的 CS2 效能優化設定已經就緒，現在您可以獲得更好的遊戲體驗。
          請確保啟動選項與驅動程式設定皆已按照引導完成。
        </p>

        <div className="sc-actions">
          <button className="sc-btn sc-launch" onClick={handleLaunch}>
            🎮 啟動遊戲 (CS2)
          </button>
          <button className="sc-btn sc-reset" onClick={onReset}>
            返回首頁 / 重新設定
          </button>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import DeviceSelection from './components/DeviceSelection'
import ModeSelection from './components/ModeSelection'
import ChecklistArea from './components/ChecklistArea'
import SetupComplete from './components/SetupComplete'
import './App.css'

export default function App() {
  const [phase, setPhase] = useState(0)
  const [deviceType, setDeviceType] = useState(null)
  const [cpuTier, setCpuTier] = useState(null)
  const [mode, setMode] = useState(null)

  const handleDeviceConfirm = (device, tier) => {
    setDeviceType(device)
    setCpuTier(tier)
    setPhase(1)
  }

  const handleModeConfirm = (selectedMode) => {
    setMode(selectedMode)
    setPhase(2)
  }

  const handleReset = () => {
    setPhase(0)
    setDeviceType(null)
    setCpuTier(null)
    setMode(null)
  }

  const handleComplete = () => {
    setPhase(3)
  }

  const steps = ['硬體確認', '優化目標', '引導清單', '完成']

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <span className="brand-cs2">CS2</span>
          <span className="brand-name">效能引導助手</span>
        </div>

        {phase > 0 && (
          <div className="header-tags">
            <span className="htag">{deviceType === 'desktop' ? '🖥 桌機' : '💻 筆電'}</span>
            <span className="htag">CPU 等級 {cpuTier}</span>
            {mode && (
              <span className={`htag htag-mode ${mode === 'extreme_fps' ? 'htag-extreme' : 'htag-stable'}`}>
                {mode === 'extreme_fps' ? '⚡ 極致幀數' : '🛡 穩定優先'}
              </span>
            )}
            <button className="reset-btn" onClick={handleReset}>
              重新開始
            </button>
          </div>
        )}
      </header>

      {/* Phase Bar */}
      <div className="phase-bar">
        <div className="phase-track-bg">
          <div
            className="phase-track-fill"
            style={{ width: `${(phase / (steps.length - 1)) * 100}%` }}
          />
        </div>
        {steps.map((label, i) => (
          <div key={i} className={`phase-step ${phase === i ? 'ps-active' : ''} ${phase > i ? 'ps-done' : ''}`}>
            <div className="phase-dot">{phase > i ? '✓' : i + 1}</div>
            <span className="phase-label">{label}</span>
          </div>
        ))}
      </div>

      {/* Pages */}
      <main className="app-body">
        {phase === 0 && <DeviceSelection onConfirm={handleDeviceConfirm} />}
        {phase === 1 && (
          <ModeSelection cpuTier={cpuTier} onConfirm={handleModeConfirm} onBack={() => setPhase(0)} />
        )}
        {phase === 2 && <ChecklistArea cpuTier={cpuTier} mode={mode} deviceType={deviceType} onComplete={handleComplete} />}
        {phase === 3 && <SetupComplete onReset={handleReset} />}
      </main>
    </div>
  )
}

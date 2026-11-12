import { useEffect, useRef, useState } from 'react'
import { CATEGORIES, CATEGORY_MAP } from './data.js'
import { settle } from './store.js'
import { IconScan } from './icons.jsx'

export default function DropSheet({ device, onClose, onDone }) {
  const [step, setStep] = useState('scan') // scan | pick | weighing | done
  const [type, setType] = useState(null)
  const [weight, setWeight] = useState(0)
  const [result, setResult] = useState(null)
  const timers = useRef([])

  useEffect(() => {
    const t = setTimeout(() => setStep('pick'), 900)
    timers.current.push(t)
    return () => timers.current.forEach(clearTimeout)
  }, [])

  function startWeigh(t) {
    setType(t)
    setStep('weighing')
    setWeight(0)
    const target = +(0.2 + Math.random() * (t === 'recycle' ? 1.3 : 1.6)).toFixed(2)
    let v = 0
    const tick = setInterval(() => {
      v = Math.min(target, +(v + target / 6).toFixed(2))
      setWeight(v)
      if (v >= target) {
        clearInterval(tick)
        const s = settle(t, target)
        setResult({ ...s, weight: target })
        setTimeout(() => setStep('done'), 450)
      }
    }, 90)
    timers.current.push(tick)
  }

  function confirm() {
    onDone(type, result.weight, result.points)
  }

  return (
    <div className="sheet-mask" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-bar" />
        <div className="sheet-head">
          <span className="sheet-title">扫码投放</span>
          <button className="sheet-close" onClick={onClose}>
            关闭
          </button>
        </div>

        {step === 'scan' && (
          <div className="scan-box">
            <div className="scan-frame">
              <div className="scan-line" />
              <IconScan />
            </div>
            <p className="scan-text">正在识别设备…</p>
            <p className="scan-sub">{device.code} · {device.name}</p>
          </div>
        )}

        {step === 'pick' && (
          <>
            <div className="dev-chip">
              <span className="dot-live" />
              已连接 {device.code}
            </div>
            <p className="sheet-label">这次投的是什么</p>
            <div className="pick-grid">
              {CATEGORIES.map((c) => (
                <button key={c.key} className="pick-item" onClick={() => startWeigh(c.key)}>
                  <span className="pick-dot" style={{ background: c.color }} />
                  <span className="pick-name">{c.name}</span>
                  <span className="pick-rate">{c.rate}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'weighing' && (
          <div className="weigh-box">
            <p className="weigh-label">称重中 · {CATEGORY_MAP[type].name}</p>
            <p className="weigh-num">
              {weight.toFixed(2)}
              <span>kg</span>
            </p>
            <div className="weigh-bar">
              <div className="weigh-fill" style={{ width: `${Math.min(100, weight * 60 + 10)}%` }} />
            </div>
            <p className="weigh-sub">请勿离开投放口</p>
          </div>
        )}

        {step === 'done' && result && (
          <div className="done-box">
            <div className="done-ring" style={{ borderColor: CATEGORY_MAP[type].color }}>
              <span className="done-plus">+{result.points}</span>
            </div>
            <p className="done-title">投放成功，积分已到账</p>
            <div className="done-rows">
              <div>
                <span>品类</span>
                <b>{CATEGORY_MAP[type].name}</b>
              </div>
              <div>
                <span>重量</span>
                <b>{result.weight.toFixed(2)} kg</b>
              </div>
              <div>
                <span>减碳</span>
                <b>{result.carbon} kgCO₂e</b>
              </div>
            </div>
            <button className="btn-primary block" onClick={confirm}>
              完成
            </button>
          </div>
        )}

        {step === 'pick' && (
          <p className="sheet-foot">规则：可回收物按重量计分，其余品类按次计分</p>
        )}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { SLOGANS, TASKS } from './data.js'
import { dayKey, fmtTime, typeName, weekDone } from './store.js'
import { IconChevron, IconLeaf, IconScan } from './icons.jsx'

export default function Home({ state, onDrop, onCheckin, onRecords, onReport }) {
  const [slogan, setSlogan] = useState(0)
  const user = state.user
  const done = weekDone(state)
  const checkedToday = state.checkin.lastDay === dayKey()
  const weekPct = Math.min(100, Math.round((done / TASKS.weekTarget) * 100))
  const recent = state.records.slice(0, 3)

  useEffect(() => {
    const t = setInterval(() => setSlogan((i) => (i + 1) % SLOGANS.length), 4200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-top">
          <div>
            <p className="hero-hi">你好，{user.name}</p>
            <p className="hero-sub">{user.community}</p>
          </div>
          <span className="tag-daren">{user.tag}</span>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <p className="stat-num">{user.points.toLocaleString()}</p>
            <p className="stat-label">积分余额</p>
          </div>
          <div className="stat-div" />
          <div className="stat">
            <p className="stat-num">
              {user.carbon}
              <span className="stat-unit">kg</span>
            </p>
            <p className="stat-label">累计减碳</p>
          </div>
        </div>
      </div>

      <div className="card device-card">
        <div className="device-left">
          <p className="device-name">{state.device.name}</p>
          <p className="device-meta">
            编码 {state.device.code} · {state.device.distance}m
          </p>
          <p className="device-proto">{state.device.protocol}</p>
        </div>
        <button className="btn-primary" onClick={onDrop}>
          <IconScan />
          扫码投放
        </button>
      </div>

      <div className="quick-row">
        <button className="quick" onClick={onRecords}>
          <span className="quick-title">投放记录</span>
          <span className="quick-sub">{state.records.length} 条</span>
        </button>
        <button className="quick" onClick={onReport}>
          <span className="quick-title">环保报告</span>
          <span className="quick-sub">本月</span>
        </button>
        <button className="quick" onClick={onRecords}>
          <span className="quick-title">积分明细</span>
          <span className="quick-sub">收支</span>
        </button>
      </div>

      <div className="slogan-card">
        <span className="slogan-icon">
          <IconLeaf />
        </span>
        <p key={slogan} className="slogan-text">
          {SLOGANS[slogan]}
        </p>
      </div>

      <div className="card">
        <div className="card-head">
          <span className="card-title">积分任务</span>
          <span className="card-note">完成任务拿额外积分</span>
        </div>

        <div className="task">
          <div>
            <p className="task-name">每日签到</p>
            <p className="task-desc">每天来看看，+{TASKS.checkinPoints} 积分</p>
          </div>
          <button
            className={checkedToday ? 'btn-ghost' : 'btn-primary small'}
            disabled={checkedToday}
            onClick={onCheckin}
          >
            {checkedToday ? '已签到' : '签到'}
          </button>
        </div>

        <div className="task">
          <div className="task-main">
            <p className="task-name">周度投放</p>
            <p className="task-desc">
              本周 {done}/{TASKS.weekTarget} 次，完成 +{TASKS.weekPoints} 积分
            </p>
            <div className="progress">
              <div className="progress-fill" style={{ width: `${weekPct}%` }} />
            </div>
          </div>
          <span className="task-badge">{weekPct >= 100 ? '已达成' : '进行中'}</span>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <span className="card-title">最近投放</span>
          <button className="link" onClick={onRecords}>
            全部 <IconChevron />
          </button>
        </div>
        {recent.length === 0 && <p className="empty">还没有投放记录，去扫码试试</p>}
        {recent.map((r) => (
          <div className="row" key={r.id}>
            <span className={`dot ${r.type}`} />
            <div className="row-main">
              <p className="row-title">{typeName(r.type)}</p>
              <p className="row-sub">
                {r.weight.toFixed(2)} kg · {fmtTime(r.at)}
              </p>
            </div>
            <span className="row-points">+{r.points}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

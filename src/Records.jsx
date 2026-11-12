import { useState } from 'react'
import { CATEGORIES, CARBON_FACTOR } from './data.js'
import { fmtTime, typeName, weekDone } from './store.js'

export function Records({ state, onBack, show = 'all' }) {
  const [filter, setFilter] = useState(show)
  const list = filter === 'all' ? state.records : state.records.filter((r) => r.type === filter)

  return (
    <div className="page">
      <div className="page-title with-back">
        <button className="back" onClick={onBack}>
          返回
        </button>
        <h2>投放记录</h2>
        <p>
          共 {state.records.length} 次，累计 {totalWeight(state).toFixed(2)} kg
        </p>
      </div>

      <div className="filter-row">
        <button className={filter === 'all' ? 'pill on' : 'pill'} onClick={() => setFilter('all')}>
          全部
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            className={filter === c.key ? 'pill on' : 'pill'}
            onClick={() => setFilter(c.key)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="card">
        {list.length === 0 && <p className="empty">这个分类还没有记录</p>}
        {list.map((r) => (
          <div className="row" key={r.id}>
            <span className={`dot ${r.type}`} />
            <div className="row-main">
              <p className="row-title">{typeName(r.type)}</p>
              <p className="row-sub">
                {r.weight.toFixed(2)} kg · {fmtTime(r.at)}
              </p>
            </div>
            <div className="row-right">
              <span className="row-points">+{r.points}</span>
              <span className="row-sub">{r.carbon} kg 碳</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Report({ state, onBack }) {
  const records = state.records
  const totalKg = totalWeight(state)
  const totalPoints = records.reduce((s, r) => s + r.points, 0)
  const totalCarbon = +records.reduce((s, r) => s + r.carbon, 0).toFixed(2)
  const byType = CATEGORIES.map((c) => {
    const rs = records.filter((r) => r.type === c.key)
    return {
      ...c,
      kg: +rs.reduce((s, r) => s + r.weight, 0).toFixed(2),
      count: rs.length,
    }
  })
  const maxKg = Math.max(1, ...byType.map((b) => b.kg))
  const level = totalKg > 20 ? 'A' : totalKg > 8 ? 'B' : 'C'

  return (
    <div className="page">
      <div className="page-title with-back">
        <button className="back" onClick={onBack}>
          返回
        </button>
        <h2>环保报告</h2>
        <p>本周已投放 {weekDone(state)} 次</p>
      </div>

      <div className="report-hero">
        <p className="report-level">环保等级 {level}</p>
        <p className="report-num">{totalCarbon} kgCO₂e</p>
        <p className="report-label">累计减碳，相当于种下 {Math.max(1, Math.round(totalCarbon / 18))} 棵树苗一年的吸收量</p>
      </div>

      <div className="grid-3">
        <div className="mini">
          <p className="mini-num">{records.length}</p>
          <p className="mini-label">投放次数</p>
        </div>
        <div className="mini">
          <p className="mini-num">{totalKg.toFixed(1)}</p>
          <p className="mini-label">总重量 kg</p>
        </div>
        <div className="mini">
          <p className="mini-num">{totalPoints}</p>
          <p className="mini-label">获得积分</p>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <span className="card-title">分类占比</span>
          <span className="card-note">按重量</span>
        </div>
        {byType.map((b) => (
          <div className="bar-row" key={b.key}>
            <span className="bar-name">{b.name}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${(b.kg / maxKg) * 100}%`, background: b.color }}
              />
            </div>
            <span className="bar-val">{b.kg} kg</span>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-head">
          <span className="card-title">减碳明细</span>
        </div>
        {CATEGORIES.map((c) => (
          <div className="row" key={c.key}>
            <span className="dot" style={{ background: c.color }} />
            <div className="row-main">
              <p className="row-title">{c.name}</p>
              <p className="row-sub">系数 {CARBON_FACTOR[c.key]} kgCO₂e / kg</p>
            </div>
            <span className="row-points">
              {(byType.find((b) => b.key === c.key).kg * CARBON_FACTOR[c.key]).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function totalWeight(state) {
  return state.records.reduce((s, r) => s + r.weight, 0)
}

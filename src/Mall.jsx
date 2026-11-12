import { useState } from 'react'
import { fmtTime } from './store.js'

export default function Mall({ state, onRedeem }) {
  const [tab, setTab] = useState('goods')
  const [msg, setMsg] = useState(null)

  function buy(g) {
    const r = onRedeem(g.id)
    setMsg(r && r.error ? r.error : `已兑换「${g.name}」，去个人中心看订单`)
    setTimeout(() => setMsg(null), 2400)
  }

  return (
    <div className="page">
      <div className="page-title">
        <h2>积分商城</h2>
        <p>
          当前积分 <b className="hl">{state.user.points.toLocaleString()}</b>，兑换后线下核销
        </p>
      </div>

      <div className="tabs">
        <button className={tab === 'goods' ? 'tab on' : 'tab'} onClick={() => setTab('goods')}>
          可兑换
        </button>
        <button className={tab === 'orders' ? 'tab on' : 'tab'} onClick={() => setTab('orders')}>
          兑换订单
        </button>
      </div>

      {tab === 'goods' && (
        <div className="goods-grid">
          {state.goods.map((g) => {
            const afford = state.user.points >= g.points
            return (
              <div className="goods" key={g.id}>
                <div className="goods-cover" style={{ background: `${g.color}1a`, color: g.color }}>
                  <span className="goods-tag">{g.tag}</span>
                  <span className="goods-letter">{g.name.slice(0, 2)}</span>
                </div>
                <div className="goods-body">
                  <p className="goods-name">{g.name}</p>
                  <p className="goods-stock">库存 {g.stock}</p>
                  <div className="goods-foot">
                    <span className="goods-points">{g.points}</span>
                    <button
                      className={afford && g.stock > 0 ? 'btn-primary tiny' : 'btn-ghost tiny'}
                      disabled={!afford || g.stock <= 0}
                      onClick={() => buy(g)}
                    >
                      {g.stock <= 0 ? '已兑完' : afford ? '兑换' : '积分不足'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'orders' && (
        <div className="card">
          {state.orders.length === 0 && <p className="empty">还没有兑换过东西</p>}
          {state.orders.map((o) => (
            <div className="row" key={o.id}>
              <div className="row-main">
                <p className="row-title">{o.name}</p>
                <p className="row-sub">{fmtTime(o.at)}</p>
              </div>
              <div className="row-right">
                <span className="row-points neg">-{o.points}</span>
                <span className="status-pill">{o.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {msg && <div className="toast">{msg}</div>}
    </div>
  )
}

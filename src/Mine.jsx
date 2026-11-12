import { useState } from 'react'
import { fmtTime } from './store.js'

export default function Mine({ state, onReset, onGoMall, onUpdateUser }) {
  const [sheet, setSheet] = useState(null)
  const u = state.user

  return (
    <div className="page">
      <div className="mine-head">
        <div className="avatar">{u.name.slice(0, 1)}</div>
        <div>
          <p className="mine-name">
            {u.name} <span className="tag-daren small">{u.tag}</span>
          </p>
          <p className="mine-sub">{u.community}</p>
          <p className="mine-sub">{u.phone ? maskPhone(u.phone) : '手机号未绑定'}</p>
        </div>
      </div>

      <div className="grid-3">
        <div className="mini">
          <p className="mini-num">{u.points.toLocaleString()}</p>
          <p className="mini-label">积分</p>
        </div>
        <div className="mini">
          <p className="mini-num">{u.carbon}</p>
          <p className="mini-label">减碳 kg</p>
        </div>
        <div className="mini">
          <p className="mini-num">{state.records.length}</p>
          <p className="mini-label">投放次数</p>
        </div>
      </div>

      <div className="card list-card">
        <button className="list-item" onClick={() => setSheet('profile')}>
          完善个人资料
        </button>
        <button className="list-item" onClick={() => setSheet('ledger')}>
          积分明细
          <span className="list-extra">{state.ledger.length} 条</span>
        </button>
        <button className="list-item" onClick={onGoMall}>
          兑换订单
          <span className="list-extra">{state.orders.length} 笔</span>
        </button>
        <button className="list-item" onClick={() => setSheet('about')}>
          关于绿循
        </button>
      </div>

      <button className="btn-ghost block danger" onClick={onReset}>
        清除本地数据（重新演示用）
      </button>
      <p className="foot-note">数据只存在这台设备的浏览器里，别人看不见，换设备也不同步</p>

      {sheet === 'ledger' && (
        <div className="sheet-mask" onClick={() => setSheet(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-bar" />
            <div className="sheet-head">
              <span className="sheet-title">积分明细</span>
              <button className="sheet-close" onClick={() => setSheet(null)}>
                关闭
              </button>
            </div>
            <div className="ledger">
              {state.ledger.map((l) => (
                <div className="row" key={l.id}>
                  <div className="row-main">
                    <p className="row-title">{l.reason}</p>
                    <p className="row-sub">{fmtTime(l.at)}</p>
                  </div>
                  <span className={l.delta > 0 ? 'row-points' : 'row-points neg'}>
                    {l.delta > 0 ? '+' : ''}
                    {l.delta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {sheet === 'profile' && (
        <ProfileSheet
          user={u}
          onClose={() => setSheet(null)}
          onSave={(v) => {
            onUpdateUser(v)
            setSheet(null)
          }}
        />
      )}

      {sheet === 'about' && (
        <div className="sheet-mask" onClick={() => setSheet(null)}>
          <div className="sheet small" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-bar" />
            <p className="sheet-label">关于绿循</p>
            <p className="cat-tip">
              校园垃圾分类积分演示版。硬件侧是一台多传感器智能分类垃圾桶，密度与视觉双识别、桶端原位降解；
              这里做的是用户端：扫码投放、积分结算、科普、商城。
            </p>
            <p className="foot-note">v0.1 · 前端演示，数据为本地模拟</p>
            <button className="btn-primary block" onClick={() => setSheet(null)}>
              好
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ProfileSheet({ user, onClose, onSave }) {
  const [form, setForm] = useState({
    name: user.name,
    community: user.community,
    phone: user.phone || '',
  })

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  return (
    <div className="sheet-mask" onClick={onClose}>
      <div className="sheet small" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-bar" />
        <p className="sheet-label">个人资料</p>
        <div className="form">
          <label>
            昵称
            <input
              value={form.name}
              maxLength={12}
              onChange={(e) => set('name', e.target.value)}
              placeholder="写个名字"
            />
          </label>
          <label>
            所属社区 / 站点
            <input
              value={form.community}
              maxLength={20}
              onChange={(e) => set('community', e.target.value)}
              placeholder="比如 学校名 · 宿舍楼"
            />
          </label>
          <label>
            手机号
            <input
              value={form.phone}
              maxLength={11}
              inputMode="numeric"
              onChange={(e) => set('phone', e.target.value.replace(/\D/g, ''))}
              placeholder="选填，只存在本地"
            />
          </label>
        </div>
        <p className="foot-note">改了只存你自己浏览器里，不会上传</p>
        <button
          className="btn-primary block"
          onClick={() => onSave({ ...form, name: form.name.trim() || '同学' })}
        >
          保存
        </button>
      </div>
    </div>
  )
}

function maskPhone(p) {
  if (p.length !== 11) return p
  return `${p.slice(0, 3)}****${p.slice(7)}`
}

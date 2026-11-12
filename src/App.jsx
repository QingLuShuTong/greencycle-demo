import { useEffect, useState } from 'react'
import Home from './Home.jsx'
import Sort from './Sort.jsx'
import Mall from './Mall.jsx'
import Mine from './Mine.jsx'
import DropSheet from './DropSheet.jsx'
import { Records, Report } from './Records.jsx'
import { IconBook, IconGift, IconHome, IconUser } from './icons.jsx'
import {
  applyDrop,
  checkIn,
  loadState,
  redeem,
  resetState,
  saveState,
} from './store.js'

const TABS = [
  { key: 'home', label: '首页', Icon: IconHome },
  { key: 'sort', label: '分类科普', Icon: IconBook },
  { key: 'mall', label: '积分商城', Icon: IconGift },
  { key: 'mine', label: '我的', Icon: IconUser },
]

export default function App() {
  const [state, setState] = useState(loadState)
  const [tab, setTab] = useState('home')
  const [view, setView] = useState('tabs')
  const [dropOpen, setDropOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    saveState(state)
  }, [state])

  function flash(text) {
    setToast(text)
    setTimeout(() => setToast(null), 2200)
  }

  function handleDropDone(type, weight) {
    const { next, points } = applyDrop(state, type, weight)
    setState(next)
    setDropOpen(false)
    setView('tabs')
    setTab('home')
    flash(`投放成功 +${points} 积分`)
  }

  function handleCheckin() {
    const next = checkIn(state)
    if (!next) {
      flash('今天已经签过了')
      return
    }
    setState(next)
    flash('签到成功 +5 积分')
  }

  function handleRedeem(id) {
    if (!id) {
      setTab('mall')
      setView('tabs')
      return
    }
    const r = redeem(state, id)
    if (r.error) return r
    setState(r.next)
    return r
  }

  function handleUpdateUser(patch) {
    setState((s) => ({ ...s, user: { ...s.user, ...patch } }))
    flash('资料已更新')
  }

  function handleReset() {
    resetState()
    setState(loadState())
    flash('本地数据已清除')
  }

  return (
    <div className="app-shell">
      <div className="phone">
        <div className="viewport">
          {view === 'tabs' && tab === 'home' && (
            <Home
              state={state}
              onDrop={() => setDropOpen(true)}
              onCheckin={handleCheckin}
              onRecords={() => setView('records')}
              onReport={() => setView('report')}
            />
          )}
          {view === 'tabs' && tab === 'sort' && <Sort />}
          {view === 'tabs' && tab === 'mall' && <Mall state={state} onRedeem={handleRedeem} />}
          {view === 'tabs' && tab === 'mine' && (
            <Mine
              state={state}
              onReset={handleReset}
              onUpdateUser={handleUpdateUser}
              onGoMall={() => {
                setTab('mall')
                setView('tabs')
              }}
            />
          )}
          {view === 'records' && <Records state={state} onBack={() => setView('tabs')} />}
          {view === 'report' && <Report state={state} onBack={() => setView('tabs')} />}
        </div>

        {view === 'tabs' && (
          <nav className="tabbar">
            {TABS.map(({ key, label, Icon }) => (
              <button
                key={key}
                className={tab === key ? 'tab-btn on' : 'tab-btn'}
                onClick={() => setTab(key)}
              >
                <Icon active={tab === key} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        )}

        {dropOpen && (
          <DropSheet
            device={state.device}
            onClose={() => setDropOpen(false)}
            onDone={handleDropDone}
          />
        )}

        {toast && <div className="toast">{toast}</div>}
      </div>

      <div className="side-note">
        <h1>绿循</h1>
        <p>校园垃圾分类积分 · 前端演示</p>
        <ul>
          <li>扫码投放：模拟称重、按品类结算积分</li>
          <li>分类科普：四色桶说明与物品速查</li>
          <li>积分商城：兑换扣分、库存与订单</li>
          <li>环保报告：重量、积分、减碳统计</li>
        </ul>
        <p className="side-foot">数据存在浏览器 localStorage，右上角没有登录，直接能用</p>
      </div>
    </div>
  )
}

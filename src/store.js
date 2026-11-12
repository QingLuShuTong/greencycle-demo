import { DEVICE, GOODS, POINT_RULE, CARBON_FACTOR, TASKS } from './data.js'

const KEY = 'greencycle_state_v2'

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function weekKey(d = new Date()) {
  const t = new Date(d)
  const day = (t.getDay() + 6) % 7
  t.setDate(t.getDate() - day)
  return dayKey(t)
}

export function defaultState() {
  return {
    user: {
      name: '同学',
      tag: '绿色达人',
      community: '山西科技学院 · 雅涵苑',
      phone: '',
      points: 1260,
      carbon: 12.64,
    },
    device: DEVICE,
    goods: GOODS.map((g) => ({ ...g })),
    records: [
      { id: 'r3', type: 'recycle', weight: 0.82, points: 8, carbon: 1.31, at: Date.now() - 1000 * 60 * 60 * 26 },
      { id: 'r2', type: 'kitchen', weight: 1.4, points: 5, carbon: 0.49, at: Date.now() - 1000 * 60 * 60 * 50 },
      { id: 'r1', type: 'recycle', weight: 1.25, points: 12, carbon: 2.0, at: Date.now() - 1000 * 60 * 60 * 74 },
    ],
    orders: [],
    ledger: [
      { id: 'l3', delta: 8, reason: '投放可回收物 0.82kg', at: Date.now() - 1000 * 60 * 60 * 26 },
      { id: 'l2', delta: 5, reason: '投放厨余垃圾', at: Date.now() - 1000 * 60 * 60 * 50 },
      { id: 'l1', delta: 12, reason: '投放可回收物 1.25kg', at: Date.now() - 1000 * 60 * 60 * 74 },
    ],
    checkin: { lastDay: null },
    week: { key: weekKey(), count: 2 },
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw)
    const base = defaultState()
    return { ...base, ...parsed, user: { ...base.user, ...(parsed.user || {}) } }
  } catch {
    return defaultState()
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* 本地存储不可用时忽略，页面照常可用 */
  }
}

export function resetState() {
  localStorage.removeItem(KEY)
}

export function uid(prefix = 'x') {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 900 + 100)}`
}

// 结算：根据品类和重量算积分、减碳
export function settle(type, weight) {
  const rule = POINT_RULE[type]
  const points = rule.perKg ? Math.max(1, Math.round(weight * rule.perKg)) : rule.perTime
  const carbon = +(weight * (CARBON_FACTOR[type] || 0)).toFixed(2)
  return { points, carbon }
}

// 投放一次，返回新状态
export function applyDrop(state, type, weight) {
  const { points, carbon } = settle(type, weight)
  const now = Date.now()
  const next = {
    ...state,
    user: {
      ...state.user,
      points: state.user.points + points,
      carbon: +(state.user.carbon + carbon).toFixed(2),
    },
    records: [{ id: uid('r'), type, weight, points, carbon, at: now }, ...state.records].slice(0, 60),
    ledger: [
      { id: uid('l'), delta: points, reason: `投放${typeName(type)} ${weight.toFixed(2)}kg`, at: now },
      ...state.ledger,
    ].slice(0, 80),
    week:
      state.week.key === weekKey()
        ? { ...state.week, count: state.week.count + 1 }
        : { key: weekKey(), count: 1 },
  }
  return { next, points, carbon }
}

export function typeName(type) {
  return { recycle: '可回收物', kitchen: '厨余垃圾', harmful: '有害垃圾', other: '其他垃圾' }[type] || '垃圾'
}

export function checkIn(state) {
  const today = dayKey()
  if (state.checkin.lastDay === today) return null
  const now = Date.now()
  return {
    ...state,
    user: { ...state.user, points: state.user.points + TASKS.checkinPoints },
    checkin: { lastDay: today },
    ledger: [
      { id: uid('l'), delta: TASKS.checkinPoints, reason: '每日签到', at: now },
      ...state.ledger,
    ].slice(0, 80),
  }
}

export function weekDone(state) {
  return state.week.key === weekKey() ? state.week.count : 0
}

// 兑换：扣积分、减库存、生成订单
export function redeem(state, goodsId) {
  const good = state.goods.find((g) => g.id === goodsId)
  if (!good) return { error: '商品不存在' }
  if (good.stock <= 0) return { error: '该商品已兑换完' }
  if (state.user.points < good.points) return { error: '积分不够' }
  const now = Date.now()
  const next = {
    ...state,
    user: { ...state.user, points: state.user.points - good.points },
    goods: state.goods.map((g) => (g.id === goodsId ? { ...g, stock: g.stock - 1 } : g)),
    orders: [
      { id: uid('o'), goodsId, name: good.name, points: good.points, at: now, status: '待核销' },
      ...state.orders,
    ],
    ledger: [
      { id: uid('l'), delta: -good.points, reason: `兑换 ${good.name}`, at: now },
      ...state.ledger,
    ].slice(0, 80),
  }
  return { next, good }
}

export function fmtTime(ts) {
  const d = new Date(ts)
  const now = new Date()
  const sameDay = dayKey(d) === dayKey(now)
  const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  if (sameDay) return `今天 ${hm}`
  const diff = Math.floor((now - d) / 86400000)
  if (diff === 1) return `昨天 ${hm}`
  return `${d.getMonth() + 1}月${d.getDate()}日 ${hm}`
}

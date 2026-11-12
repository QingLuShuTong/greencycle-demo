import { useState } from 'react'
import { CATEGORIES } from './data.js'
import { IconChevron } from './icons.jsx'

export default function Sort() {
  const [open, setOpen] = useState('recycle')
  const [item, setItem] = useState(null)

  return (
    <div className="page">
      <div className="page-title">
        <h2>分类科普</h2>
        <p>四类垃圾怎么分，投错一次污染一整桶</p>
      </div>

      <div className="bin-strip">
        {CATEGORIES.map((c) => (
          <div key={c.key} className="bin-chip" style={{ borderColor: c.color }}>
            <span className="bin-dot" style={{ background: c.color }} />
            <span>{c.name}</span>
            <span className="bin-name">{c.bin}</span>
          </div>
        ))}
      </div>

      {CATEGORIES.map((c) => {
        const active = open === c.key
        return (
          <div className={`card cat-card ${active ? 'active' : ''}`} key={c.key}>
            <button className="cat-head" onClick={() => setOpen(active ? null : c.key)}>
              <span className="cat-bar" style={{ background: c.color }} />
              <div className="cat-main">
                <p className="cat-name">{c.name}</p>
                <p className="cat-sub">{c.bin} · {c.rate}</p>
              </div>
              <span className={`chev ${active ? 'up' : ''}`}>
                <IconChevron />
              </span>
            </button>

            {active && (
              <div className="cat-body">
                <p className="cat-desc">{c.desc}</p>
                <p className="cat-label">常见物品</p>
                <div className="chips">
                  {c.items.map((i) => (
                    <button key={i} className="chip" onClick={() => setItem({ ...c, item: i })}>
                      {i}
                    </button>
                  ))}
                </div>
                <p className="cat-label">投放注意</p>
                <p className="cat-tip">{c.tips}</p>
              </div>
            )}
          </div>
        )
      })}

      {item && (
        <div className="sheet-mask" onClick={() => setItem(null)}>
          <div className="sheet small" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-bar" />
            <p className="sheet-label">{item.item}</p>
            <div className="answer">
              <span className="bin-dot" style={{ background: item.color }} />
              属于 <b>{item.name}</b>（{item.bin}）
            </div>
            <p className="cat-tip">{item.tips}</p>
            <button className="btn-primary block" onClick={() => setItem(null)}>
              知道了
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { dutiesTemplates } from '../lib/data.js'
import { getLS, setLS } from '../lib/storage.js'

const TABS = ['Daily','Weekly','Monthly','Quarterly','Yearly']

export default function Duties() {
  const [tab, setTab] = useState('Daily')
  const [duties, setDuties] = useState(getLS('duties_v2', dutiesTemplates))

  useEffect(()=> setLS('duties_v2', duties), [duties])

  const addCustom = () => {
    const group = prompt('Group name (e.g., Morning Routine)') || 'Custom'
    const text = prompt('Duty text') || ''
    if(!text) return
    setDuties({
      ...duties,
      [tab]: { ...(duties[tab]||{}), [group]: [ ...(duties[tab]?.[group]||[]), text ] }
    })
  }

  return (
    <div className="space-y-4">
      <div className="text-2xl font-bold text-slate-800">Duties</div>
      <div className="flex items-center gap-2 text-sm">
        {TABS.map(t => (
          <button key={t} className={`px-3 py-1.5 rounded-lg border ${t===tab?'bg-white shadow-subtle':''}`} onClick={()=>setTab(t)}>{t}</button>
        ))}
        <button className="ml-auto btn" onClick={addCustom}>+ Add Custom Duty</button>
      </div>

      {Object.entries(duties[tab]||{}).map(([group, items]) => (
        <div key={group} className="card p-4 space-y-3">
          <div className="text-lg font-semibold">{group}</div>
          <div className="space-y-2">
            {items.map((txt, i) => (
              <label key={i} className="flex items-center gap-3 p-2 rounded-lg bg-amber-50/30">
                <input type="checkbox" /> <span>{txt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
